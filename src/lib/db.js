import Database from 'better-sqlite3';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Define db path (store it in the root of the project)
const dbPath = join(__dirname, '../../sqlite.db');

// Create the database connection
const db = new Database(dbPath);

// Initialize table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS menus (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_featured INTEGER DEFAULT 0,
    category_id INTEGER,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  )
`);

// Agregamos columnas faltantes si la tabla ya existía (migración manual rápida)
try {
  const info = db.prepare("PRAGMA table_info(menus)").all();
  
  const hasFeaturedCol = info.some(col => col.name === 'is_featured');
  if (!hasFeaturedCol) {
    db.exec('ALTER TABLE menus ADD COLUMN is_featured INTEGER DEFAULT 0');
  }

  const hasCategoryIdCol = info.some(col => col.name === 'category_id');
  if (!hasCategoryIdCol) {
    db.exec('ALTER TABLE menus ADD COLUMN category_id INTEGER');
  }
} catch (e) {
  console.error("Error updating schema:", e);
}

export default db;
