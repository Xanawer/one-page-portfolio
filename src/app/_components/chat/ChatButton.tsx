"use client";

import { MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { BrutalButton } from "../common/BrutalButton";

const ChatPopUp = lazy(() => import("./ChatPopUp"));

const DRAG_BOUNDS = { minX: 0, maxX: 16, minY: -80, maxY: 0 };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function ChatButton() {
  const returnedFromSignIn = useSearchParams().get("chat") === "1";
  const [opened, setOpened] = useState(false);
  const isChatOpen = opened || returnedFromSignIn;
  const [isCompact, setIsCompact] = useState(true);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const titleId = useId();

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

  const close = useCallback(() => {
    setOpened(false);
    setOffset({ x: 0, y: 0 });
    if (returnedFromSignIn) {
      const url = new URL(window.location.href);
      url.searchParams.delete("chat");
      window.history.replaceState(null, "", url);
    }
    triggerRef.current?.focus();
  }, [returnedFromSignIn]);

  useEffect(() => {
    if (!isChatOpen) return;
    // Focus the stable panel, not a loading button that is about to disappear.
    panelRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isChatOpen, close]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (isCompact || event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, select")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setOffset({
      x: clamp(drag.originX + dx, DRAG_BOUNDS.minX, DRAG_BOUNDS.maxX),
      y: clamp(drag.originY + dy, DRAG_BOUNDS.minY, DRAG_BOUNDS.maxY),
    });
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Chat with me!"
        aria-haspopup="dialog"
        aria-expanded={isChatOpen}
        onClick={() => (isChatOpen ? close() : setOpened(true))}
        className="chat-launcher flex min-h-12 w-11 shrink-0 flex-col items-center justify-center gap-1 rounded-md border-l border-slate-300 font-sans text-[0.625rem] font-medium hover:bg-slate-300 focus-visible:outline-indigo-600 sidebar:fixed sidebar:bottom-3 sidebar:left-6 sidebar:z-[100] sidebar:w-auto sidebar:flex-row sidebar:gap-3 sidebar:border-0 sidebar:px-3 sidebar:font-mono sidebar:text-xs sidebar:text-white sidebar:hover:bg-white/10 sidebar:hover:text-cyan-200"
      >
        <MessageCircle
          size={18}
          aria-hidden="true"
          className="sidebar:hidden"
        />
        <span className="sidebar:hidden">Chat</span>
        <span
          aria-hidden="true"
          data-cat={` ／l、\n（ﾟ､ ｡ ７\n  l、ﾞ ~ヽ\n  じしf_, )ノ`}
          className="hidden text-left whitespace-pre text-cyan-200 before:content-[attr(data-cat)] sidebar:block"
        />
        <span className="hidden sidebar:inline">Chat with me!</span>
      </button>

      {isChatOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          data-testid="chat-panel"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={
            !isCompact && (offset.x !== 0 || offset.y !== 0)
              ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
              : undefined
          }
          className="chat-panel-enter dark fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-3 z-[120] flex h-[min(28rem,calc(100dvh-5.5rem-env(safe-area-inset-bottom)))] w-[calc(100vw-1.5rem)] max-w-lg flex-col justify-between overflow-auto rounded-base border-2 border-darkBorder bg-darkBg font-mono text-darkText shadow-dark focus-visible:outline-none sidebar:bottom-4 sidebar:left-4 sidebar:h-80 sidebar:max-h-[calc(100dvh-2rem)]"
        >
          <h2 id={titleId} className="sr-only">
            Chat with me
          </h2>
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
      )}
    </>
  );
}
