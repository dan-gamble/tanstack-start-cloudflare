import { sql } from "drizzle-orm";
import { index, int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const shops = sqliteTable(
  "shop",
  {
    shopDomain: text().primaryKey(),

    appId: text(),
    shopifyId: text(),

    createdAt: int({ mode: "timestamp" }).default(sql`(unixepoch())`).notNull(),
    updatedAt: int({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("shops_shop_domain_idx").on(table.shopDomain)],
);

export type SelectShop = typeof shops.$inferSelect;
