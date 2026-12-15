"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const copied = result === "copied";

  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 3_000);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <div>
      <div className="flex min-w-0 items-center gap-2">
        <a
          href={`mailto:${email}`}
          className="flex min-h-10 min-w-0 items-center gap-2 break-all opacity-90 transition-opacity hover:opacity-100"
        >
          <Mail size={20} aria-hidden="true" />
          {email}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          className="grid size-10 shrink-0 place-items-center rounded-base border-2 border-white/40 p-1 text-white/70 transition-colors hover:border-cyan-300 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-hidden [@media(scripting:none)]:hidden"
        >
          {copied ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
        </button>
      </div>
      <span role="status" className="block text-xs text-cyan-200">
        {copied
          ? "Email copied"
          : result === "failed"
            ? "Copy unavailable. Select the email address to copy it."
            : ""}
      </span>
    </div>
  );
}
