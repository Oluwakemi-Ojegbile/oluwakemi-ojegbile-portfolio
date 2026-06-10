"use client";

import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
  Button,
} from "@/components/ui/primitives";

type ServiceItem = {
  label: string;
};

type ServiceGroup = {
  title: string;
  icon: string;
  accent: string;
  items: ServiceItem[];
};

const SERVICES: ServiceGroup[] = [
  {
    title: "Website Management",
    icon: "🌐",
    accent: "from-indigo-500/20 to-indigo-500/5",
    items: [
      { label: "Hosting and domain renewal assistance" },
      { label: "Portfolio website creation" },
      { label: "Business website development" },
    ],
  },
  {
    title: "AI and App Development",
    icon: "🤖",
    accent: "from-violet-500/20 to-violet-500/5",
    items: [{ label: "Certified AI tool user for app creation and updates" }],
  },
  {
    title: "Tech Career Guidance",
    icon: "🚀",
    accent: "from-sky-500/20 to-sky-500/5",
    items: [
      { label: "Web development mentorship" },
      { label: "Tech career path guidance" },
      { label: "Frontend skill development" },
    ],
  },
  {
    title: "Business Support",
    icon: "💼",
    accent: "from-emerald-500/20 to-emerald-500/5",
    items: [{ label: "Official email address creation" }],
  },
  {
    title: "Tutoring Services",
    icon: "🎓",
    accent: "from-pink-500/20 to-pink-500/5",
    items: [{ label: "Frontend engineering tutoring" }],
  },
];

export function ServicesSection() {
  return (
    <Section id="services">
      <div className="space-y-10">
        <header className="max-w-3xl">
          <SectionEyebrow>Services</SectionEyebrow>
          <SectionTitle>Transforming ideas into digital reality.</SectionTitle>
          <SectionSubcopy>
            From building polished websites to guiding careers in tech, I offer
            a range of services tailored to individuals, startups, and growing
            businesses. Reach out and let&apos;s figure out how I can help you.
          </SectionSubcopy>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((group) => (
            <article
              key={group.title}
              className={`relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/40 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)]`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-linear-to-br ${group.accent} opacity-60`}
              />
              <div className="relative space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-xl ring-1 ring-slate-700/60"
                    aria-hidden="true"
                  >
                    {group.icon}
                  </span>
                  <h3 className="font-heading text-base font-semibold text-slate-50">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* CTA card */}
          <article className="relative overflow-hidden rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-6 shadow-[0_18px_45px_rgba(79,70,229,0.2)]">
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-indigo-500/10 to-pink-500/5 opacity-70" />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-xl ring-1 ring-slate-700/60">
                  ✨
                </span>
                <h3 className="font-heading text-base font-semibold text-slate-50">
                  Need something else?
                </h3>
                <p className="text-xs text-slate-400">
                  Don&apos;t see exactly what you need? Feel free to reach out
                  and let&apos;s talk about how I can help.
                </p>
              </div>
              <Button href="#contact" size="md" className="w-fit">
                Get in touch
              </Button>
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
}
