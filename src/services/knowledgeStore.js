import fs from "node:fs/promises";
import path from "node:path";
import { env } from "../config/env.js";
import { knowledgeIndexPath, knowledgeRoot } from "../config/paths.js";
import { LruCache } from "../utils/lruCache.js";
import { dayToFileName, normalizeText, tokenize, unique } from "../utils/text.js";
import { logger } from "../utils/logger.js";

const FOLDER_ALIASES = {
  days: ["day", "battle", "war", "kurukshetra", "sunrise", "sunset"],
  characters: ["character", "warrior", "person", "hero", "villain", "king", "queen"],
  weapons: ["weapon", "astra", "bow", "mace", "conch", "sword", "arrow"],
  kingdoms: ["kingdom", "realm", "city", "country", "alliance"],
  important_places: ["place", "location", "field", "forest", "city", "river"],
  hidden_gems: ["hidden", "gem", "lesser", "unknown", "secret", "story"],
  relationships: ["relationship", "relation", "friend", "enemy", "teacher", "student", "parent"],
  genealogy: ["genealogy", "lineage", "family", "birth", "ancestor"],
  philosophy: ["philosophy", "dharma", "karma", "yoga", "truth", "duty"],
  bhagavad_gita: ["gita", "krishna", "arjuna", "teaching", "yoga"],
  previous_births: ["previous", "birth", "rebirth", "karma", "curse"],
  after_war: ["after", "aftermath", "survivor", "curse", "rule"],
  timeline: ["timeline", "chronology", "sequence", "tomorrow", "yesterday"],
  glossary: ["meaning", "define", "definition", "term", "what is"]
};

class KnowledgeStore {
  constructor() {
    this.rootIndex = null;
    this.entries = [];
    this.entriesByFolder = new Map();
    this.entriesById = new Map();
    this.cache = new LruCache(env.knowledgeCacheItems);
    this.initialized = false;
  }

  async initialize() {
    const raw = await fs.readFile(knowledgeIndexPath, "utf8");
    this.rootIndex = JSON.parse(raw);
    this.entries = [];
    this.entriesByFolder.clear();
    this.entriesById.clear();

    for (const folder of this.rootIndex.folders || []) {
      const folderPath = path.join(knowledgeRoot, folder);
      const files = await this.#walkJson(folderPath).catch(() => []);
      for (const filePath of files) {
        const relativePath = path.relative(knowledgeRoot, filePath).replaceAll(path.sep, "/");
        const fileName = path.basename(filePath);
        const id = path.basename(fileName, ".json");
        const stat = await fs.stat(filePath);
        const entry = {
          id,
          folder,
          fileName,
          path: filePath,
          relativePath,
          size: stat.size,
          terms: this.#entryTerms(folder, id, fileName, relativePath)
        };
        this.entries.push(entry);
        if (!this.entriesByFolder.has(folder)) this.entriesByFolder.set(folder, []);
        this.entriesByFolder.get(folder).push(entry);
        this.entriesById.set(`${folder}:${id}`, entry);
        this.entriesById.set(id, entry);
      }
    }

    this.initialized = true;
    logger.info("Knowledge store initialized", { files: this.entries.length, folders: this.rootIndex.folders?.length || 0 });
  }

  async #walkJson(directory) {
    const result = [];
    const items = await fs.readdir(directory, { withFileTypes: true });
    for (const item of items) {
      const itemPath = path.join(directory, item.name);
      if (item.isDirectory()) {
        result.push(...await this.#walkJson(itemPath));
      } else if (item.isFile() && item.name.endsWith(".json")) {
        result.push(itemPath);
      }
    }
    return result;
  }

  #entryTerms(folder, id, fileName, relativePath) {
    return unique([
      ...tokenize(folder),
      ...tokenize(id),
      ...tokenize(fileName),
      ...tokenize(relativePath),
      ...(FOLDER_ALIASES[folder] || [])
    ]);
  }

  ensureReady() {
    if (!this.initialized) throw new Error("Knowledge store is not initialized.");
  }

  getRootIndex() {
    this.ensureReady();
    return this.rootIndex;
  }

  getFolders() {
    this.ensureReady();
    return this.rootIndex.folders || [];
  }

  list(folder) {
    this.ensureReady();
    return (this.entriesByFolder.get(folder) || []).map((entry) => ({
      id: entry.id,
      folder: entry.folder,
      fileName: entry.fileName,
      path: entry.relativePath,
      size: entry.size
    }));
  }

  counts() {
    this.ensureReady();
    return Object.fromEntries(this.getFolders().map((folder) => [folder, this.entriesByFolder.get(folder)?.length || 0]));
  }

  stats() {
    this.ensureReady();
    return {
      initialized: this.initialized,
      totalFiles: this.entries.length,
      folders: this.counts(),
      cache: this.cache.stats()
    };
  }

  findDayEntry(day) {
    const fileName = dayToFileName(day);
    if (!fileName) return null;
    return (this.entriesByFolder.get("days") || []).find((entry) => entry.fileName === fileName) || null;
  }

  findEntryByReference(reference) {
    if (!reference) return null;
    const normalized = String(reference).replaceAll("\\", "/").replace(/^knowledge\//, "");
    const directPath = this.entries.find((entry) => entry.relativePath === normalized || entry.relativePath.endsWith(normalized));
    if (directPath) return directPath;

    const withoutJson = normalized.replace(/\.json$/i, "");
    const parts = withoutJson.split("/");
    if (parts.length >= 2) {
      const folder = parts.at(-2);
      const id = parts.at(-1);
      const byFolderId = this.entriesById.get(`${folder}:${id}`);
      if (byFolderId) return byFolderId;
    }

    const id = path.basename(withoutJson);
    return this.entriesById.get(id) || null;
  }

  async loadEntry(entry) {
    if (!entry) return null;
    const cached = this.cache.get(entry.relativePath);
    if (cached) return cached;
    const raw = await fs.readFile(entry.path, "utf8");
    const json = JSON.parse(raw);
    const loaded = { entry, json };
    this.cache.set(entry.relativePath, loaded);
    return loaded;
  }

  inferFolders(query, session = {}) {
    const tokens = new Set(tokenize(`${query} ${session.topic || ""} ${session.character || ""} ${session.weapon || ""} ${session.location || ""}`));
    const folders = new Set(["days", "characters", "timeline", "relationships", "glossary"]);
    for (const [folder, aliases] of Object.entries(FOLDER_ALIASES)) {
      if (aliases.some((alias) => tokens.has(alias))) folders.add(folder);
    }
    if (session.character) folders.add("characters");
    if (session.weapon) folders.add("weapons");
    if (session.location) folders.add("important_places");
    if (session.day) folders.add("days");
    return [...folders].filter((folder) => this.entriesByFolder.has(folder));
  }

  searchEntries(query, options = {}) {
    this.ensureReady();
    const { folders = this.getFolders(), limit = 12, boostIds = [] } = options;
    const tokens = tokenize(query);
    const tokenSet = new Set(tokens);
    const boostSet = new Set(boostIds.map((id) => normalizeText(id)));
    const candidates = folders.flatMap((folder) => this.entriesByFolder.get(folder) || []);
    return candidates
      .map((entry) => {
        let score = 0;
        for (const term of entry.terms) {
          if (tokenSet.has(term)) score += 6;
          if (tokens.some((token) => term.includes(token) || token.includes(term))) score += 2;
        }
        if (boostSet.has(normalizeText(entry.id)) || boostSet.has(normalizeText(entry.relativePath))) score += 20;
        if (entry.folder === "days" && /\bday\s*\d{1,2}\b/i.test(query)) score += 8;
        return { entry, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.size - b.entry.size)
      .slice(0, limit)
      .map((item) => item.entry);
  }

  extractReferences(json) {
    const references = [];
    const visit = (value, key = "") => {
      if (Array.isArray(value)) {
        for (const item of value) visit(item, key);
        return;
      }
      if (value && typeof value === "object") {
        for (const [childKey, childValue] of Object.entries(value)) visit(childValue, childKey);
        return;
      }
      if (typeof value !== "string") return;
      const refKey = normalizeText(key);
      if (
        refKey.includes("related") ||
        refKey.includes("cross") ||
        refKey.includes("character") ||
        refKey.includes("weapon") ||
        refKey.includes("kingdom") ||
        refKey.includes("place") ||
        value.endsWith(".json")
      ) {
        references.push(value);
      }
    };
    visit(json);
    return unique(references).slice(0, 80);
  }
}

export const knowledgeStore = new KnowledgeStore();
