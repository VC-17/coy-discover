
import Database from "better-sqlite3";

// Create/connect to SQLite database
const db = new Database("./data/coy.db");

// Create tables if they don't exist
db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL,
        photo TEXT,
        bio TEXT,
        city TEXT,
        interests TEXT,
        liked_user INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS swipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        profile_id INTEGER NOT NULL,
        action TEXT NOT NULL CHECK(action IN ('like', 'pass')),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(profile_id)
    );
`);

// Migration: Add liked_user column if it doesn't exist
const columns = db.prepare("PRAGMA table_info(profiles)").all();

if (!columns.some(column => column.name === "liked_user")) {
    db.exec(`
        ALTER TABLE profiles
        ADD COLUMN liked_user INTEGER DEFAULT 0
    `);
}

export default db;
