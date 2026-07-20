import { env } from "../config/env.js";
import { extractDayNumber, normalizeText, safeJsonStringify, tokenize, truncate, unique } from "../utils/text.js";
import { knowledgeStore } from "./knowledgeStore.js";

function scoreText(text, queryTokens) {
  const normalized = normalizeText(text);
  let score = 0;
  for (const token of queryTokens) {
    if (normalized.includes(token)) score += token.length > 4 ? 4 : 2;
  }
  return score;
}

function collectChunks(value, path = "root", chunks = []) {
  if (value == null) return chunks;
  if (typeof value === "string") {
    if (value.length > 40) chunks.push({ path, text: value });
    return chunks;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    chunks.push({ path, text: String(value) });
    return chunks;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectChunks(item, `${path}[${index}]`, chunks));
    return chunks;
  }
  if (typeof value === "object") {
    const title = value.title || value.name || value.id || "";
    const summary = value.summary || value.description || value.explanation || value.answer || "";
    if (title || summary) chunks.push({ path, text: [title, summary].filter(Boolean).join(" - ") });
    for (const [key, item] of Object.entries(value)) {
      collectChunks(item, `${path}.${key}`, chunks);
    }
  }
  return chunks;
}

class RetrievalService {
  async retrieve({ message, session, overrides = {} }) {
    const activeDay = overrides.day || extractDayNumber(message) || session.currentDay || null;
    const query = [
      message,
      session.currentTopic,
      session.currentCharacter,
      session.currentWeapon,
      session.currentLocation,
      activeDay ? `day ${activeDay}` : ""
    ].filter(Boolean).join(" ");

    const folders = knowledgeStore.inferFolders(query, {
      day: activeDay,
      topic: session.currentTopic,
      character: session.currentCharacter,
      weapon: session.currentWeapon,
      location: session.currentLocation
    });

    const prioritized = [];
    const dayEntry = activeDay ? knowledgeStore.findDayEntry(activeDay) : null;
    // Always include the active day file - this is the primary knowledge source.
    // Without this, generic questions like "who is fighting today?" score 0 and
    // return the fallback "I do not know" message even when the day is selected.
    if (dayEntry) prioritized.push(dayEntry);

    const searchFolders = activeDay ? folders.filter((folder) => folder !== "days") : folders;
    const searched = knowledgeStore.searchEntries(query, {
      folders: searchFolders,
      limit: 8,
      boostIds: [
        session.currentCharacter,
        session.currentWeapon,
        session.currentLocation,
        session.currentTopic
      ].filter(Boolean)
    });

    // If score-based search found nothing but we have an active day, that day file
    // is still valid context (covers all events of that day). Do NOT filter it out.
    // The prioritized day entry is always kept regardless of search results.
    const firstPass = unique([...prioritized, ...searched].map((entry) => entry.relativePath))
      .map((relativePath) => [...prioritized, ...searched].find((entry) => entry.relativePath === relativePath))
      .filter(Boolean)
      .slice(0, 10);

    const loaded = [];
    for (const entry of firstPass) {
      const item = await knowledgeStore.loadEntry(entry);
      if (item) loaded.push(item);
    }

    const references = unique(loaded.flatMap((item) => knowledgeStore.extractReferences(item.json)));
    const referencedEntries = [];
    for (const reference of references) {
      const entry = knowledgeStore.findEntryByReference(reference);
      if (entry && !firstPass.some((item) => item.relativePath === entry.relativePath)) referencedEntries.push(entry);
      if (referencedEntries.length >= 6) break;
    }

    for (const entry of referencedEntries) {
      if (this.#isAllowedByDay(entry, activeDay)) {
        const item = await knowledgeStore.loadEntry(entry);
        if (item) loaded.push(item);
      }
    }

    const queryTokens = tokenize(query);
    const contextFiles = loaded
      .filter((item) => this.#isAllowedByDay(item.entry, activeDay))
      .map((item) => this.#summarizeLoadedFile(item, queryTokens))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    const context = this.#buildContext(contextFiles, activeDay);
    // hasContext is true if we have context files OR if the active day file was found.
    // This prevents false "I do not know" fallbacks when the day is set but the
    // query words (e.g. "today", "fighting", "who") score 0 in keyword search.
    const hasContext = contextFiles.length > 0 || (activeDay && dayEntry != null);
    return {
      activeDay,
      folders,
      files: contextFiles.map(({ entry, score }) => ({ path: entry.relativePath, folder: entry.folder, id: entry.id, score })),
      context,
      hasContext
    };
  }

  async travelContext({ day, location, character, topic, weapon }) {
    const message = [`day ${day}`, location, character, topic, weapon].filter(Boolean).join(" ");
    return this.retrieve({
      message,
      session: { currentDay: day, currentLocation: location, currentCharacter: character, currentTopic: topic, currentWeapon: weapon },
      overrides: { day }
    });
  }

  #isAllowedByDay(entry, activeDay) {
    if (!activeDay) return true;
    if (entry.folder !== "days") return true;
    return entry.fileName === `day${String(activeDay).padStart(2, "0")}.json`;
  }

  #summarizeLoadedFile(item, queryTokens) {
    const chunks = collectChunks(item.json)
      .map((chunk) => ({ ...chunk, score: scoreText(`${chunk.path} ${chunk.text}`, queryTokens) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    const baseScore = scoreText(`${item.entry.relativePath} ${item.entry.id} ${item.entry.folder}`, queryTokens);
    const score = baseScore + chunks.reduce((sum, chunk) => sum + chunk.score, 0);
    const selected = chunks.some((chunk) => chunk.score > 0) ? chunks.filter((chunk) => chunk.score > 0).slice(0, 6) : chunks.slice(0, 4);

    return {
      entry: item.entry,
      score,
      chunks: selected,
      metadata: {
        id: item.json.id,
        title: item.json.title || item.json.name,
        file_type: item.json.file_type,
        day_number: item.json.day_number,
        source_note: item.json.source_note || item.json.source_status || item.json.source_policy
      }
    };
  }

  #buildContext(files, activeDay) {
    let remaining = env.maxContextChars;
    const context = {
      retrieval_scope: {
        active_day: activeDay,
        rule: activeDay
          ? `Only Day ${activeDay} day-file knowledge may be used for war-day events. Do not reveal later day events unless the user travels there.`
          : "No active day selected. Use only retrieved context and invite the user to travel when chronology matters."
      },
      files: []
    };

    for (const file of files) {
      if (remaining <= 0) break;
      const fileContext = {
        path: file.entry.relativePath,
        folder: file.entry.folder,
        id: file.entry.id,
        metadata: file.metadata,
        excerpts: file.chunks.map((chunk) => ({
          path: chunk.path,
          text: truncate(chunk.text, 700)
        }))
      };
      const serialized = safeJsonStringify(fileContext, remaining);
      remaining -= serialized.length;
      context.files.push(fileContext);
    }

    return context;
  }
}

export const retrievalService = new RetrievalService();
