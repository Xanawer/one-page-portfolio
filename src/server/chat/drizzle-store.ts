import "server-only";
import { and, count, desc, eq, gte } from "drizzle-orm";
import { db } from "../db";
import { chats } from "../db/schema";
import { groupChatsByUser } from "./group";
import type { ChatStore } from "./types";

export function createDrizzleStore(): ChatStore {
  return {
    async insert(input) {
      const [chat] = await db
        .insert(chats)
        .values({
          userId: input.userId,
          message: input.message,
          isAdmin: input.isAdmin,
        })
        .returning();
      if (!chat) throw new Error("Insert failed to return a chat row");
      return chat;
    },

    async listByUser(userId) {
      return db.query.chats.findMany({
        where: eq(chats.userId, userId),
        orderBy: desc(chats.createdAt),
      });
    },

    async listAllGrouped() {
      const rows = await db
        .select({
          id: chats.id,
          userId: chats.userId,
          message: chats.message,
          isAdmin: chats.isAdmin,
          createdAt: chats.createdAt,
        })
        .from(chats)
        .orderBy(desc(chats.createdAt));
      return groupChatsByUser(rows);
    },

    async countRecent(userId, since) {
      const [row] = await db
        .select({ total: count() })
        .from(chats)
        .where(and(eq(chats.userId, userId), gte(chats.createdAt, since)));
      return row?.total ?? 0;
    },
  };
}
