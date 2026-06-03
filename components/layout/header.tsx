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
          </div>
        </div>
      </div>
    </header>
  );
}
