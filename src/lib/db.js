import { MongoClient } from 'mongodb';

const uri = import.meta.env.MONGODB_URI;
const dbName = import.meta.env.MONGODB_DB_NAME || 'mindspark';

let client = null;
let db = null;

// Lazily connect. Returns null if unavailable so callers can fall back to seed data.
export async function getDb() {
  if (db) return db;
  if (!uri) return null;
  try {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(dbName);
    return db;
  } catch (err) {
    console.error('[DB] connection failed:', err.message);
    return null;
  }
}

export async function getCollection(name) {
  const database = await getDb();
  return database ? database.collection(name) : null;
}
