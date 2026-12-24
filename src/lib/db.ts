import "server-only";
import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const isBuild = process.env.NEXT_PHASE === "phase-production-build";

if (!uri && !isBuild) {
  throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.");
}

type MongoCache = { client: MongoClient; indexes?: Promise<void> };
const globalForMongo = globalThis as typeof globalThis & { __mongo?: MongoCache };

// One client per server instance. The driver connects lazily on the first query.
const cache: MongoCache =
  globalForMongo.__mongo ??
  (globalForMongo.__mongo = {
    client: new MongoClient(uri ?? "mongodb://127.0.0.1:27017"),
  });

export const client = cache.client;
export const db: Db = client.db(process.env.MONGODB_DB ?? "atf-todo");

/** Creates the indexes our queries rely on, once per server instance. */
export function ensureIndexes(): Promise<void> {
  cache.indexes ??= Promise.all([
    db.collection("lists").createIndex({ userId: 1, createdAt: -1 }),
    db.collection("items").createIndex({ listId: 1, done: 1, createdAt: 1 }),
    db.collection("items").createIndex({ userId: 1 }),
  ]).then(() => undefined);
  return cache.indexes;
}
