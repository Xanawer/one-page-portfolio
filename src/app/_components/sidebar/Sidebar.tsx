"use client";

import { memo } from "react";
import { Instagram, Github, Linkedin } from "../common/social-icons";
import type { SectionNavigation } from "../sections/section-meta";

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://www.github.com/Xanawer" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/Xanawer",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/LaZZyBird",
  },
] as const;

const Sidebar = memo(function Sidebar({
  sections,
  activeId,
  scrollTo,
}: SectionNavigation) {
  return (
    <aside
      aria-label="Profile and navigation"
      className="portfolio-sidebar fixed inset-y-0 left-0 z-[99] hidden w-72 flex-col border-r border-white/10 bg-shell/90 pb-20 shadow-lg lg:w-80 sidebar:flex"
    >
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex min-h-full w-full flex-col items-center justify-center py-5">
          <div className="flex w-full flex-col items-start justify-start px-10 *:py-2">
            <div className="flex items-center gap-2 py-0! font-mono text-[0.65rem] tracking-widest text-gray-400 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
              />
              Open to opportunities
            </div>
            <p className="font-mono text-sm font-semibold">
              <i> James </i> Lim Zhong Zhi
            </p>
            <p className="font-mono text-xs">
              <span className="border-b border-cyan-300/70 pb-0.5 text-cyan-200">
                Full-Stack Developer
              </span>
            </p>
            <p className="sidebar-bio font-mono text-xs leading-relaxed text-pretty text-gray-400">
              Based in Singapore. I build web apps and open-source tools for
              developers, including Asciility.
            </p>
          </div>
          <div className="mt-3 flex w-full flex-col items-start gap-2 px-10">
            <a
              href="https://www.linkedin.com/in/Xanawer"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border-2 border-dashed border-white px-4 py-2 font-mono text-xs uppercase transition-[transform,border-radius,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:rounded-md hover:shadow-[4px_4px_0px_white] focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-hidden"
            >
              View LinkedIn
            </a>
            <ul className="flex items-center justify-start gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <li
                  key={href}
                  className="transition-transform duration-200 hover:-translate-y-1.5"
                >
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-hidden"
                  >
                    <Icon size={22} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav
            aria-label="Section links"
            className="portfolio-links flex w-full flex-col items-start justify-start px-10 py-3"
          >
            {sections.map((section, index) => {
              const isActive = activeId === section.id;
              return (
                <div
                  key={section.id}
                  className="group relative w-full py-1"
                >
                  <div
                    data-sidebar-line={section.id}
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-[7px] left-0 h-0 w-[100px] origin-left border-2 transition-[transform,border-color] duration-200 ease-out ${
                      isActive
                        ? "scale-x-100 border-cyan-300"
                        : "scale-x-[0.1] border-white group-hover:scale-x-100"
                    }`}
                  />
                  <div
                    className={`sidebar-label mt-4 ml-[18px] w-fit transition-transform duration-200 ease-out ${
                      isActive
                        ? "translate-x-[90px]"
                        : "translate-x-0 group-hover:translate-x-[90px]"
                    }`}
                  >
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`font-mono text-sm transition-colors ${
                        isActive ? "text-white" : "text-gray-300 hover:text-white"
                      }`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollTo(section.id);
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className={`mr-2 text-[0.6rem]/5 tabular-nums transition-colors ${
                          isActive ? "text-cyan-300" : "text-gray-500"
                        }`}
                      >
                        {String(index).padStart(2, "0")}
                      </span>
                      {section.label}
                    </a>
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
});

export default Sidebar;
