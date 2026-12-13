import { clerkMiddleware } from "@clerk/nextjs/server";
export default clerkMiddleware();

export const config = {
  // Skip static files and the two public, script-free Offload pages.
  matcher: [
    "/((?!offload(?:/privacy)?/?$|.*\\..*|_next).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};
