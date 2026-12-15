import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import {
  createChatInbox,
  type ChatInboxError,
  type Viewer,
} from "@simple/server/chat";
import { createDrizzleStore } from "@simple/server/chat/drizzle-store";

const inbox = createChatInbox(createDrizzleStore());

const sendRequestSchema = z.object({
  message: z.string(),
  replyingTo: z.string().optional(),
});

const STATUS_BY_REASON: Record<ChatInboxError, number> = {
  unauthenticated: 401,
  unauthorized: 403,
  rate_limited: 429,
  invalid: 400,
};

const PRIVATE_NO_STORE = {
  "Cache-Control": "private, no-store, max-age=0",
} as const;

async function currentViewer(): Promise<Viewer> {
  const { userId, sessionClaims } = await auth();
  return {
    userId,
    role: sessionClaims?.metadata.role === "admin" ? "admin" : "user",
  };
}

function errorResponse(reason: ChatInboxError) {
  const headers: Record<string, string> = { ...PRIVATE_NO_STORE };
  if (reason === "rate_limited") headers["Retry-After"] = "60";
  return Response.json(
    { reason },
    { status: STATUS_BY_REASON[reason], headers },
  );
}

export async function GET() {
  try {
    const result = await inbox.list(await currentViewer());
    if (!result.ok) return errorResponse(result.reason);
    return Response.json(result.view, { headers: PRIVATE_NO_STORE });
  } catch (error) {
    console.error("GET /api/chats failed:", error);
    return Response.json(
      { reason: "internal_error" },
      { status: 500, headers: PRIVATE_NO_STORE },
    );
  }
}

export async function POST(request: Request) {
  let body: z.infer<typeof sendRequestSchema>;
  try {
    body = sendRequestSchema.parse(await request.json());
  } catch {
    return errorResponse("invalid");
  }
  try {
    const result = await inbox.send(
      await currentViewer(),
      body.message,
      body.replyingTo,
    );
    if (!result.ok) return errorResponse(result.reason);
    return Response.json(result.chat, {
      status: 201,
      headers: PRIVATE_NO_STORE,
    });
  } catch (error) {
    console.error("POST /api/chats failed:", error);
    return Response.json(
      { reason: "internal_error" },
      { status: 500, headers: PRIVATE_NO_STORE },
    );
  }
}
