"use client";

import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
  TechTag,
} from "@/components/ui/primitives";

type Group = {
  title: string;
  items: string[];
};

const GROUPS: Group[] = [
  {
    title: "Frontend core",
    items: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "SCSS",
    ],
  },
  {
    title: "State & architecture",
    items: ["Redux", "Context API", "React Query", "Custom hooks", "Modular architecture"],
  },
  {
    title: "Testing & quality",
    items: [
      "Jest",
      "React Testing Library",
      "Playwright / Cypress (exposure)",
      "Storybook (design systems)",
    ],
  },
  {
    title: "Performance & optimisation",
    items: [
      "Code splitting",
      "Bundle analysis",
      "Caching strategies",
      "Lighthouse audits",
      "Web Vitals monitoring",
    ],
  },
  {
    title: "Tooling & workflow",
    items: [
      "Git & GitHub",
      "CI/CD pipelines",
      "ESLint & Prettier",
      "Design tokens",
      "Component libraries",
    ],
  },
];

export function StackSection() {
  return (
    <Section id="stack">
      <div className="space-y-8">
        <header className="max-w-3xl">
          <SectionEyebrow>Tech stack</SectionEyebrow>
          <SectionTitle>
            The tools I use to keep teams fast and confident.
          </SectionTitle>
          <SectionSubcopy>
            I&apos;m comfortable joining established stacks, introducing structure
            where it&apos;s missing, and documenting decisions so future engineers
            can move quickly without surprises.
          </SectionSubcopy>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {GROUPS.map((group) => (
            <section
              key={group.title}
              aria-label={group.title}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.9)]"
            >
              <h3 className="font-heading text-base text-slate-50">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {group.items.map((item) => (
                  <TechTag key={item} label={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}

