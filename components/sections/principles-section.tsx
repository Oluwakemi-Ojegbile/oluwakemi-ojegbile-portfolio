"use client";

import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
} from "@/components/ui/primitives";

const PRINCIPLES = [
  {
    title: "Performance-first experiences",
    body: "Set and enforce performance budgets, use profiling and monitoring, and treat regressions as incidents, not nice-to-have improvements.",
  },
  {
    title: "Testable architecture",
    body: "Favour pure, predictable components with clear boundaries so behaviour is easy to unit test, mock, and evolve.",
  },
  {
    title: "Scalable component systems",
    body: "Build composable primitives, not one-off components, and document patterns so teams can move quickly without sacrificing consistency.",
  },
  {
    title: "Accessibility by default",
    body: "Ship semantics, keyboard support, and contrast as table stakes. Audit flows and fix issues before users have to report them.",
  },
  {
    title: "Clean Git workflows",
    body: "Small, focused pull requests with clear descriptions, checks that must pass, and reviews that teach rather than gatekeep.",
  },
  {
    title: "CI/CD as culture",
    body: "Automated checks, preview environments, and guardrails that make the right thing the easy thing for every engineer.",
  },
  {
    title: "Mentorship & standards",
    body: "Invest in documentation, pairing, and feedback so junior and mid-level engineers can confidently own production-facing surfaces.",
  },
];

export function PrinciplesSection() {
  return (
    <Section id="principles">
      <div className="space-y-8">
        <header className="max-w-3xl">
          <SectionEyebrow>Engineering principles</SectionEyebrow>
          <SectionTitle>
            How I think about building and scaling frontend teams.
          </SectionTitle>
          <SectionSubcopy>
            Principles are only useful if they show up in day-to-day decisions.
            These are the lenses I use when reviewing architecture, mentoring
            engineers, and planning roadmap work.
          </SectionSubcopy>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map((principle) => (
            <article
              key={principle.title}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5 text-sm text-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.9)]"
            >
              <h3 className="font-heading text-base text-slate-50">
                {principle.title}
              </h3>
              <p className="mt-2 text-xs text-slate-400">{principle.body}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

