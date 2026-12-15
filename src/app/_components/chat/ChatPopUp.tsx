"use client";

import type { ChatMessage, ListView } from "@simple/server/chat";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import ChatBubble from "./ChatBubble";
import {
  ClerkProvider,
  SignInButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";
import { BrutalButton } from "../common/BrutalButton";

type ChatDto = Omit<ChatMessage, "createdAt"> & { createdAt: string };

const ERROR_TEXT: Record<string, string> = {
  rate_limited: "Slow down — try again in a minute.",
  unauthenticated: "Please sign in to chat.",
  unauthorized: "You are not allowed to do that.",
  invalid: "That message cannot be sent.",
};

type Props = { onClose: () => void };

export default function ChatPopUp(props: Props) {
  return (
    <ClerkProvider prefetchUI={false}>
      <ChatSession {...props} />
    </ClerkProvider>
  );
}

function ChatSession(props: Props) {
  const { userId } = useAuth();
  return <ChatPanel key={userId} isSignedIn={!!userId} {...props} />;
}

function ChatPanel({ onClose, isSignedIn }: Props & { isSignedIn: boolean }) {
  const [chats, setChats] = useState<ChatDto[]>([]);
  const [chatText, setChatText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isSignedIn) return;
    const controller = new AbortController();
    async function getChats() {
      try {
        const res = await fetch("/api/chats", { signal: controller.signal });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            reason?: string;
          };
          setError(ERROR_TEXT[data.reason ?? ""] ?? "Couldn't load messages.");
          return;
        }
        const view = (await res.json()) as ListView;
        if (view.kind === "own") {
          setChats(view.chats as unknown as ChatDto[]);
        }
      } catch {
        if (!controller.signal.aborted) setError("Couldn't load messages.");
      }
    }
    void getChats();
    return () => controller.abort();
  }, [isSignedIn]);

  async function sendChat(message: string) {
    setError("");
    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { reason?: string };
        setError(ERROR_TEXT[data.reason ?? ""] ?? "Something went wrong.");
        return;
      }
      const chat = (await res.json()) as ChatDto;
      setChats((prevChats) => [chat, ...prevChats]);
    } catch (e) {
      console.error(e);
      setError("Something went wrong.");
    }
  }

  return (
    <>
      <div className="flex min-h-16 shrink-0 flex-row items-center justify-between gap-2 border-b-2 border-border bg-main px-3 py-2 sm:px-6 sm:py-3 dark:border-darkBorder">
        <div className="min-w-0 flex-1">
          {isSignedIn ? (
            <UserButton
              showName
              appearance={{
                elements: {
                  userButtonOuterIdentifier: "text-text font-heading font-mono",
                },
              }}
            />
          ) : (
            <span className="font-heading text-text">Chat with me</span>
          )}
        </div>
        <BrutalButton variant="neutral" size="sm" onClick={onClose}>
          Close
        </BrutalButton>
      </div>
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto bg-bg dark:bg-darkBg">
        {isSignedIn ? (
          <>
            {chats.length === 0 && (
              <div className="flex h-full items-center justify-center">
                <p className="text-center font-mono text-xs text-text/60 italic dark:text-darkText/60">
                  No messages yet — say hi!
                </p>
              </div>
            )}
            <AnimatePresence>
              {chats.map((chat) => (
                <ChatBubble
                  key={`chatbubble-${chat.id}`}
                  message={chat.message}
                  sender={chat.isAdmin ? "Admin" : "Me"}
                  createdAt={chat.createdAt}
                  isAdmin={chat.isAdmin}
                />
              ))}
            </AnimatePresence>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <p className="text-center font-mono text-text dark:text-darkText">
              Please sign in to chat.
            </p>
            <SignInButton
              forceRedirectUrl="/?chat=1"
              signUpForceRedirectUrl="/?chat=1"
            >
              <BrutalButton className="font-mono">Sign In</BrutalButton>
            </SignInButton>
          </div>
        )}
      </div>
      {isSignedIn && (
        <div className="flex shrink-0 flex-row items-center justify-between border-t-2 border-border bg-white px-3 py-3 dark:border-darkBorder dark:bg-darkBg">
          <div className="flex w-full flex-col">
            {error !== "" && (
              <p className="pb-1 font-mono text-xs text-red-500">{error}</p>
            )}
            <div className="flex min-w-0 flex-row items-center">
              <input
                placeholder="Write a message"
                aria-label="Message"
                type="text"
                className="w-full flex-1 rounded-base border-2 border-border bg-white px-2 py-1 font-mono font-base text-text placeholder:text-black/50 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:border-darkBorder dark:bg-darkBg dark:text-darkText dark:placeholder:text-darkText/50"
                value={chatText}
                onChange={(e) => {
                  setChatText(e.target.value);
                }}
                onKeyUp={(e) => {
                  if (e.key === "Enter" && chatText.trim() !== "") {
                    void sendChat(chatText);
                    setChatText("");
                  }
                }}
              ></input>
              <BrutalButton
                className="ml-2 shrink-0 font-mono sm:ml-3"
                size="sm"
                title="Send Chat"
                onClick={() => {
                  if (chatText.trim() === "") return;
                  void sendChat(chatText);
                  setChatText("");
                }}
              >
                Send
              </BrutalButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
