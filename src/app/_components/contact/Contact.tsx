"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Mail } from "lucide-react";
import { Github } from "../common/social-icons";
import DottedButton from "../common/DottedButton";
import { EMAIL } from "../content/content";

function CopyEmail() {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const copied = result === "copied";

  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 3_000);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <div>
      <div className="flex min-w-0 items-center gap-2">
        <Link
          href={`mailto:${EMAIL}`}
          className="flex min-h-10 min-w-0 items-center gap-2 break-all opacity-90 transition-opacity hover:opacity-100"
        >
          <Mail size={20} aria-hidden="true" />
          {EMAIL}
        </Link>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          className="grid size-10 shrink-0 place-items-center rounded-base border-2 border-white/40 p-1 text-white/70 transition-all hover:border-cyan-300 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-hidden"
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

export default function Contact() {
  return (
    <div className="mt-2 space-y-5">
      <p className="max-w-prose text-sm text-pretty text-gray-200 max-sm:leading-relaxed sm:text-base">
        Have a role in mind or a question about Asciility? Send me an email.
      </p>

      <div className="flex flex-wrap gap-3">
        <Link href={`mailto:${EMAIL}`}>
          <DottedButton>Email me</DottedButton>
        </Link>
        <Link
          href="https://www.linkedin.com/in/Xanawer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <DottedButton>LinkedIn</DottedButton>
        </Link>
      </div>

      <div className="flex flex-col gap-1 font-mono text-sm">
        <CopyEmail />
        <Link
          href="https://github.com/Xanawer"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 min-w-0 items-center gap-2 break-all opacity-90 transition-opacity hover:opacity-100"
        >
          <Github size={20} aria-hidden="true" />
          github.com/Xanawer
        </Link>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-6 font-mono text-[0.65rem] tracking-widest text-gray-400 uppercase">
        <span>© {new Date().getFullYear()} James Lim Zhong Zhi</span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
          />
          Open to opportunities
        </span>
      </footer>
    </div>
  );
}
