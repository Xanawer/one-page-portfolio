"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BrutalButton } from "../common/BrutalButton";

const ChatPopUp = lazy(() => import("./ChatPopUp"));

export default function ChatButton() {
  const returnedFromSignIn = useSearchParams().get("chat") === "1";
  const [opened, setOpened] = useState(false);
  const isChatOpen = opened || returnedFromSignIn;
  const [isCompact, setIsCompact] = useState(true);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isChatOpen) return;
    const query = window.matchMedia(
      "(width < 48rem), (height < 36rem), (pointer: coarse)",
    );
    const update = () => setIsCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [isChatOpen]);

  function close() {
    setOpened(false);
    if (returnedFromSignIn) {
      const url = new URL(window.location.href);
      url.searchParams.delete("chat");
      window.history.replaceState(null, "", url);
    }
  }

  return (
    <Dialog.Root
      modal={false}
      open={isChatOpen}
      onOpenChange={(next) => (next ? setOpened(true) : close())}
    >
      <Dialog.Trigger
        aria-label="Chat with me!"
        className="flex min-h-12 w-11 shrink-0 flex-col items-center justify-center gap-1 rounded-md border-l border-slate-300 font-sans text-[0.625rem] font-medium hover:bg-slate-300 focus-visible:outline-indigo-600 sidebar:fixed sidebar:bottom-3 sidebar:left-6 sidebar:z-[100] sidebar:w-auto sidebar:flex-row sidebar:gap-3 sidebar:border-0 sidebar:px-3 sidebar:font-mono sidebar:text-xs sidebar:text-white sidebar:hover:bg-white/10 sidebar:hover:text-cyan-200"
      >
        <MessageCircle size={18} aria-hidden="true" className="sidebar:hidden" />
        <span className="sidebar:hidden">Chat</span>
        <span
          aria-hidden="true"
          data-cat={` ／l、\n（ﾟ､ ｡ ７\n  l、ﾞ ~ヽ\n  じしf_, )ノ`}
          className="hidden text-left whitespace-pre text-cyan-200 before:content-[attr(data-cat)] sidebar:block"
        />
        <span className="hidden sidebar:inline">Chat with me!</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          asChild
          ref={panel}
          data-testid="chat-panel"
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            // Focus the stable panel, not a loading button that is about to disappear.
            event.preventDefault();
            panel.current?.focus({ preventScroll: true });
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            drag={!isCompact}
            dragConstraints={{ top: -80, right: 16, bottom: 0, left: 0 }}
            dragElastic={0.1}
            className="dark fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-3 z-[120] flex h-[min(28rem,calc(100dvh-5.5rem-env(safe-area-inset-bottom)))] w-[calc(100vw-1.5rem)] max-w-lg flex-col justify-between overflow-auto rounded-base border-2 border-darkBorder bg-darkBg font-mono text-darkText shadow-dark focus-visible:outline-none sidebar:bottom-4 sidebar:left-4 sidebar:h-80 sidebar:max-h-[calc(100dvh-2rem)]"
          >
            <Dialog.Title className="sr-only">Chat with me</Dialog.Title>
            <Suspense
              fallback={
                <div className="flex items-center justify-between bg-main p-3 text-text">
                  <span role="status">Loading chat…</span>
                  <BrutalButton variant="neutral" size="sm" onClick={close}>
                    Close
                  </BrutalButton>
                </div>
              }
            >
              <ChatPopUp onClose={close} />
            </Suspense>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
