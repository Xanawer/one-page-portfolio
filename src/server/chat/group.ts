import type { ChatMessage, Conversation } from "./types";

/** Groups pre-ordered (newest-first) chat rows by userId in O(n) time. */
export function groupChatsByUser(rows: readonly ChatMessage[]): Conversation[] {
  const byUser = new Map<string, ChatMessage[]>();
  for (const row of rows) {
    const existing = byUser.get(row.userId);
    if (existing) existing.push(row);
    else byUser.set(row.userId, [row]);
  }
  const conversations: Conversation[] = [];
  for (const [userId, chats] of byUser) {
    conversations.push({ userId, chats });
  }
  return conversations;
}
