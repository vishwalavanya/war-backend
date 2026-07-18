import crypto from "node:crypto";
import { env } from "../config/env.js";

class MemoryService {
  constructor() {
    this.sessions = new Map();
  }

  getOrCreate(sessionId) {
    const id = sessionId || crypto.randomUUID();
    if (!this.sessions.has(id)) {
      this.sessions.set(id, {
        id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        currentDay: null,
        currentLocation: null,
        currentCharacter: null,
        currentTopic: null,
        currentWeapon: null,
        currentTimeline: null,
        history: []
      });
    }
    return this.sessions.get(id);
  }

  updateContext(session, patch = {}) {
    if (patch.day !== undefined) session.currentDay = patch.day;
    if (patch.location !== undefined) session.currentLocation = patch.location || null;
    if (patch.character !== undefined) session.currentCharacter = patch.character || null;
    if (patch.topic !== undefined) session.currentTopic = patch.topic || null;
    if (patch.weapon !== undefined) session.currentWeapon = patch.weapon || null;
    if (patch.timeline !== undefined) session.currentTimeline = patch.timeline || null;
    session.updatedAt = new Date().toISOString();
    return session;
  }

  resetTravelContext(session, patch = {}) {
    session.currentDay = patch.day || null;
    session.currentLocation = patch.location || null;
    session.currentCharacter = patch.character || null;
    session.currentTopic = patch.topic || null;
    session.currentWeapon = patch.weapon || null;
    session.currentTimeline = patch.timeline || null;
    session.history = [];
    session.updatedAt = new Date().toISOString();
    return session;
  }

  addMessage(session, role, content) {
    session.history.push({ role, content, time: new Date().toISOString() });
    while (session.history.length > env.maxHistoryMessages) session.history.shift();
    session.updatedAt = new Date().toISOString();
  }

  addAssistantMessage(session, content) {
    if (!content) return;
    this.addMessage(session, "assistant", content);
  }

  publicSession(session) {
    return {
      sessionId: session.id,
      currentDay: session.currentDay,
      currentLocation: session.currentLocation,
      currentCharacter: session.currentCharacter,
      currentTopic: session.currentTopic,
      currentWeapon: session.currentWeapon,
      currentTimeline: session.currentTimeline,
      historySize: session.history.length,
      updatedAt: session.updatedAt
    };
  }

  stats() {
    return {
      sessions: this.sessions.size
    };
  }
}

export const memoryService = new MemoryService();
