import { eq } from "drizzle-orm";
import { users, type Database } from "@bueno/db";
import type { CreateUserInput } from "./user.types.ts";

export async function listUsers(db: Database) {
  return db.select().from(users).orderBy(users.createdAt);
}

export async function getUser(db: Database, id: string) {
  const rows = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function createUser(db: Database, input: CreateUserInput) {
  const [row] = await db.insert(users).values(input).returning();
  return row;
}
