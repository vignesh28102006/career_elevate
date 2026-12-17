import "dotenv/config";
import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@shared/schema";

const databaseUrl = process.env.NODE_ENV === "test" ? process.env.DATABASE_URL_TEST : process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error(process.env.NODE_ENV === "test" ? "DATABASE_URL_TEST is required" : "DATABASE_URL is required");
}

function createTestDatabase(connectionString: string) {
  const pool = new Pool({ connectionString, max: 1, idleTimeoutMillis: 0 });
  pool.on("error", (error) => {
    console.error("Unexpected error on idle database connection", error);
  });
  return drizzlePg(pool, { schema });
}

function createProductionDatabase(connectionString: string) {
  neonConfig.webSocketConstructor = WebSocket;
  return drizzle(neon(connectionString), { schema });
}

export const db = process.env.NODE_ENV === "test"
  ? createTestDatabase(databaseUrl)
  : createProductionDatabase(databaseUrl);


export async function closeTestDatabase() {
  if (db.$client instanceof Pool) {
    await db.$client.end();
  }
}
