"use client";

import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
} from "@/components/ui/primitives";

const IMPACT_ITEMS = [
  {
    label: "Experience",
    value: "6+ years",
    detail: "Shipping and maintaining production React applications.",
  },
  {
    label: "Performance",
    value: "Up to 65% faster",
    detail: "Through bundle analysis, code splitting, and caching strategies.",
  },
  {
    label: "Deployment quality",
    value: "50% fewer defects",
    detail: "By establishing CI/CD, pre-deploy checks, and test coverage.",
  },
  {
    label: "Team leadership",
    value: "Led 5 engineers",
    detail: "Driving standards, reviews, and technical direction.",
  },
  {
    label: "Accessibility",
    value: "WCAG 2.1 AA",
    detail: "Semantics, keyboard support, and colour contrast as defaults.",
  },
];

export function ImpactSection() {
  return (
    <Section id="impact">
      <div className="glass-section px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.1fr)] md:items-start">
          <div>
            <SectionEyebrow>Impact</SectionEyebrow>
            <SectionTitle>
              Measurable outcomes, not just features shipped.
            </SectionTitle>
            <SectionSubcopy>
              I care about what happens after a release: are flows faster, is
              support quieter, did the team ship with confidence? My work is
              rooted in metrics like performance budgets, error rates, adoption, and a
              strong feedback loop with stakeholders.
            </SectionSubcopy>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            {IMPACT_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4 text-sm shadow-[0_16px_40px_rgba(15,23,42,0.9)]"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                  {item.label}
                </dt>
                <dd className="mt-1">
                  <p className="font-heading text-xl text-slate-50">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

