import { knowledgeStore } from "../services/knowledgeStore.js";
import { memoryService } from "../services/memoryService.js";

function listFolder(folder) {
  return knowledgeStore.list(folder);
}

export function getDays(_req, res) {
  res.json({ items: listFolder("days") });
}

export function getCharacters(_req, res) {
  res.json({ items: listFolder("characters") });
}

export function getWeapons(_req, res) {
  res.json({ items: listFolder("weapons") });
}

export function getPlaces(_req, res) {
  res.json({ items: listFolder("important_places") });
}

export function getHealth(_req, res) {
  res.json({
    ok: true,
    service: "Mahabharata Time Travel",
    time: new Date().toISOString()
  });
}

export function getStats(_req, res) {
  res.json({
    knowledge: knowledgeStore.stats(),
    memory: memoryService.stats()
  });
}
