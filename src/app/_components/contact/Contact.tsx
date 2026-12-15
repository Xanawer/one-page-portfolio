import { Github } from "../common/social-icons";
import DottedButton from "../common/DottedButton";
import { EMAIL } from "../content/content";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <div className="mt-2 space-y-5">
      <p className="max-w-prose text-sm text-pretty text-gray-200 max-sm:leading-relaxed sm:text-base">
        Have a role in mind or a question about Asciility? Send me an email.
      </p>

      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`}>
          <DottedButton>Email me</DottedButton>
        </a>
        <a
          href="https://www.linkedin.com/in/Xanawer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <DottedButton>LinkedIn</DottedButton>
        </a>
      </div>

      <div className="flex flex-col gap-1 font-mono text-sm">
        <CopyEmail email={EMAIL} />
        <a
          href="https://github.com/Xanawer"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 min-w-0 items-center gap-2 break-all opacity-90 transition-opacity hover:opacity-100"
        >
          <Github size={20} aria-hidden="true" />
          github.com/Xanawer
        </a>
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
