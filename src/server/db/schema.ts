import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  pgTableCreator,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const createTable = pgTableCreator(
  (name) => `one-page-portfolio_${name}`,
);

// Visitors chat with the site owner (many-to-one by userId).
export const chats = createTable(
  "chat",
  {
    id: varchar("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    userId: varchar("user_id").notNull(),
    message: varchar("message", { length: 1024 }).notNull(),
    isAdmin: boolean("is_admin").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
  },
  (table) => [
    index("chat_user_id_idx").on(table.userId),
    index("chat_user_id_created_at_idx").on(table.userId, table.createdAt),
  ],
);
