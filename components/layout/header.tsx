"use client";

import { useState } from "react";
import { Button } from "@/components/ui/primitives";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="sticky top-0 z-30 border-b border-(--border-subtle) bg-(--bg-page)/95 backdrop-blur-xl"
      aria-label="Primary"
    >
      <div className="container-grid">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <a href="#hero" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-500/10 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-400/40">
              OJ
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="font-heading text-sm font-semibold text-foreground">
                Oluwakemi Ojegbile
              </span>
              <span className="text-[0.72rem] text-(--fg-muted)">
                Senior Frontend Engineer · Remote Worldwide
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-(--fg-muted) md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                href="#projects"
                variant="ghost"
                size="md"
                className="text-[0.7rem] md:text-xs"
              >
                View projects
              </Button>
              <Button
                href="#contact"
                size="md"
                className="text-[0.7rem] md:text-xs"
              >
                Contact
              </Button>
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-(--fg-muted) transition hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-(--border-subtle) py-4 md:hidden">
            <nav className="flex flex-col gap-4 text-sm font-medium text-(--fg-muted)">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="transition hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <Button
                href="#projects"
                variant="ghost"
                size="md"
                onClick={closeMenu}
              >
                View projects
              </Button>
              <Button href="#contact" size="md" onClick={closeMenu}>
                Contact
              </Button>
            </div>
          </div>
        )}
      </div>

      {menuOpen && (
        <button
          type="button"
          onClick={closeMenu}
          className="fixed inset-0 z-[-1] bg-slate-950/60 backdrop-blur-sm md:hidden"
          aria-label="Close menu"
        />
      )}
    </header>
  );
}
