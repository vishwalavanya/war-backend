export function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s_-]/g, " ")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(value = "") {
  const stopWords = new Set([
    "the", "a", "an", "and", "or", "to", "of", "in", "on", "for", "with", "from", "by", "is", "are", "was",
    "were", "what", "who", "why", "when", "where", "how", "tell", "me", "about", "please", "does", "do", "did"
  ]);
  return normalizeText(value)
    .split(" ")
    .filter((token) => token.length > 1 && !stopWords.has(token));
}

export function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

export function truncate(value = "", max = 4000) {
  const text = String(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 20)}... [truncated]`;
}

export function dayToFileName(day) {
  const value = Number(day);
  if (!Number.isInteger(value) || value < 1 || value > 18) return null;
  return `day${String(value).padStart(2, "0")}.json`;
}

export function extractDayNumber(value = "") {
  const normalized = normalizeText(value);
  const direct = normalized.match(/\bday\s*(\d{1,2})\b/);
  if (direct) {
    const day = Number(direct[1]);
    if (day >= 1 && day <= 18) return day;
  }
  return null;
}

export function safeJsonStringify(value, maxChars) {
  return truncate(JSON.stringify(value, null, 2), maxChars);
}
