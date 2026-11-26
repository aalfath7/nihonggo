import { drizzle } from "drizzle-orm/d1";
import * as schema from "../../../drizzle/schema";

export type CloudflareEnv = {
  DB: D1Database;
};

export function createDb(database: D1Database) {
  return drizzle(database, { schema });
}
