import { groupChatsByUser } from "./group";
import type { ChatMessage, ChatStore } from "./types";

export function createMemoryStore(): ChatStore {
  let nextId = 1;
  let lastTimestamp = 0;
  const rows: ChatMessage[] = [];

  return {
    async insert(input) {
      const now = Date.now();
      lastTimestamp = now > lastTimestamp ? now : lastTimestamp + 1;
      const chat: ChatMessage = {
        id: `mem_${nextId++}`,
        userId: input.userId,
        message: input.message,
        isAdmin: input.isAdmin,
        createdAt: new Date(lastTimestamp),
      };
      rows.push(chat);
      return chat;
    },

    async listByUser(userId) {
      return rows
        .filter((row) => row.userId === userId)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    },

    async listAllGrouped() {
      const newestFirst = [...rows].sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );
      return groupChatsByUser(newestFirst);
    },

    async countRecent(userId, since) {
      return rows.filter(
        (row) => row.userId === userId && row.createdAt >= since,
      ).length;
    },
  };
}
