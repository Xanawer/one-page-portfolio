"use client";

import { useSearchParams } from "next/navigation";
import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrutalButton } from "../common/BrutalButton";

const ChatPopUp = lazy(() => import("./ChatPopUp"));

export default function ChatButton() {
  const returnedFromSignIn = useSearchParams().get("chat") === "1";
  const [opened, setOpened] = useState(false);
  const isChatOpen = opened || returnedFromSignIn;
  const [isCompact, setIsCompact] = useState(true);

  useEffect(() => {
    if (!isChatOpen) return;
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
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
    <AnimatePresence>
      {isChatOpen ? (
        <motion.div
          key={"chatbox"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          drag={!isCompact}
          dragConstraints={{ top: -160, right: 16, bottom: 0, left: 0 }}
          dragElastic={0.1}
          className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-0 z-[999] max-w-full p-3 md:bottom-0 md:p-4"
        >
          <div
            data-testid="chat-panel"
            role="dialog"
            aria-label="Chat with me"
            className="dark flex h-[min(28rem,calc(100dvh-6rem-env(safe-area-inset-bottom)))] min-h-[16rem] w-[calc(100vw-1.5rem)] max-w-lg flex-col justify-between overflow-hidden rounded-base border-2 border-border bg-white font-mono shadow-light transition duration-300 md:h-80 md:w-[32rem] md:resize-y dark:border-darkBorder dark:bg-darkBg dark:shadow-dark"
          >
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
          </div>
        </motion.div>
      ) : (
        <motion.div
          key={"chatbutton"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.25 } }}
          exit={{ opacity: 0 }}
          className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-0 z-[100] p-3 md:bottom-0 md:p-4"
        >
          <button
            type="button"
            aria-label="Chat with me!"
            className="absolute bottom-0 left-0"
            onClick={() => setOpened(true)}
          >
            <pre
              aria-hidden="true"
              className="text-left text-xs transition-all duration-100 hover:-translate-y-1 hover:cursor-pointer hover:text-gray-400"
            >
              {`
⠀ ／l、
（ﾟ､ ｡ ７
⠀ l、ﾞ ~ヽ
   じしf_, )ノ  Chat with me!
               `}
            </pre>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
