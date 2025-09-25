import { drizzle } from "drizzle-orm/d1";
import { env } from "cloudflare:workers";
import { shops } from "./schema/shops";

export const db = drizzle(env.DB || "", {
  casing: "snake_case",
  schema: {
    shops,
  },
});
