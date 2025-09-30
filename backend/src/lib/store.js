import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

function readDB() {
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    fs.writeFileSync(dbPath, JSON.stringify({ students: [], securities: [], warden: null, rooms: [], nightPasses: [], keyTransactions: [] }, null, 2));
  }
  const raw = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(raw || '{}');
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export function getCollection(name) {
  const db = readDB();
  return db[name] || [];
}

export function setCollection(name, value) {
  const db = readDB();
  db[name] = value;
  writeDB(db);
}

export function replaceDB(newDb) {
  writeDB(newDb);
}

export function appendItem(name, item) {
  const items = getCollection(name);
  items.push(item);
  setCollection(name, items);
  return item;
}

export function updateItem(name, predicate, updates) {
  const items = getCollection(name);
  const idx = items.findIndex(predicate);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates };
  setCollection(name, items);
  return items[idx];
}

export function removeItem(name, predicate) {
  const items = getCollection(name);
  const filtered = items.filter(i => !predicate(i));
  setCollection(name, filtered);
  return items.length - filtered.length;
}
