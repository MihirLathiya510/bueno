import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@bueno/shared/env";
import * as schema from "./schema/index.ts";

export type Database = ReturnType<typeof drizzle<typeof schema>>;

export function createDb(url: string): Database {
  const client = postgres(url, { prepare: false });
  return drizzle(client, { schema });
}

export const db = createDb(env.DATABASE_URL);
