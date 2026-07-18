import fs from "node:fs";
import path from "node:path";

const root = path.resolve("knowledge");

function walk(directory, files = []) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const itemPath = path.join(directory, item.name);
    if (item.isDirectory()) walk(itemPath, files);
    else if (item.isFile() && item.name.endsWith(".json")) files.push(itemPath);
  }
  return files;
}

const files = walk(root);
for (const file of files) {
  JSON.parse(fs.readFileSync(file, "utf8"));
}

console.log(`Valid JSON files: ${files.length}`);
