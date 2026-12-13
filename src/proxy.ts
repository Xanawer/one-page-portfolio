import { clerkMiddleware } from "@clerk/nextjs/server";
export default clerkMiddleware();

export const config = {
  // The portfolio itself is public. Only chat APIs and the return from
  // Clerk sign-in need session middleware (and its browser handshake).
  matcher: [
    "/(api|trpc)(.*)",
    { source: "/", has: [{ type: "query", key: "chat", value: "1" }] },
  ],
};
