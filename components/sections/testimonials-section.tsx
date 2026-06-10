"use client";

import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
} from "@/components/ui/primitives";

type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Engineering Manager",
    role: "Engineering Manager",
    company: "SaaS / Fintech (available on request)",
    quote:
      "Oluwakemi consistently turned ambiguous product ideas into clear, testable frontend work. She raised the bar on code quality while keeping delivery predictable.",
  },
  {
    name: "Product Designer",
    role: "Senior Product Designer",
    company: "Healthtech (available on request)",
    quote:
      "Working with Oluwakemi felt like a true partnership. She anticipated UX edge cases, pushed for accessible patterns, and kept the experience cohesive across releases.",
  },
  {
    name: "Frontend Engineer",
    role: "Frontend Engineer (mentee)",
    company: "Cross-functional squad",
    quote:
      "Her reviews were detailed but kind, and over time our whole team started thinking more deeply about architecture, naming, and testing.",
  },
];

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <div className="space-y-8">
        <header className="max-w-3xl">
          <SectionEyebrow>Testimonials</SectionEyebrow>
          <SectionTitle>What it&apos;s like partnering with me.</SectionTitle>
          <SectionSubcopy>
            The statements below are anonymised for privacy. Full references and
            contact details can be shared during later stages of your process.
          </SectionSubcopy>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name + t.role}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5 text-sm text-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.9)]"
            >
              <blockquote className="text-xs text-slate-300">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-slate-400">
                <p className="font-semibold text-slate-200">{t.name}</p>
                <p>
                  {t.role} · <span className="text-slate-500">{t.company}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
