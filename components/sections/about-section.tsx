import Image from "next/image";
import { Section } from "@/components/section";
import {
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
} from "@/components/ui/primitives";

export function AboutSection() {
  return (
    <Section id="about">
      <div className="glass-section px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-start">
          <div>
            <SectionEyebrow>About</SectionEyebrow>
            <SectionTitle>
              I build frontends that balance product ambition with operational
              reality.
            </SectionTitle>
            <SectionSubcopy>
              Over the last 6+ years, I&apos;ve helped product and engineering
              leaders ship complex web products in healthcare, fintech, and
              consumer domains. I bridge design, engineering, and business by
              pairing strong React & TypeScript skills with clear communication,
              thoughtful trade-offs, and a strong sense of ownership.
            </SectionSubcopy>
            <SectionSubcopy className="mt-4">
              As a team lead, I align squads around outcomes, not tickets. I
              introduce patterns that make codebases easier to reason about,
              create design systems that scale, and coach engineers so quality
              becomes a habit, not a last-minute scramble.
            </SectionSubcopy>
            <SectionSubcopy className="mt-4">
              I also partner directly with individuals and small businesses to
              plan, design, and build personal websites and marketing sites, from
              the first content outline through to launch, so your online presence
              feels as intentional as your product.
            </SectionSubcopy>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/40 p-5 text-sm text-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.9)]">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-indigo-500/60 bg-slate-900/80 float-slow-sm">
                <Image
                  src="/oluwakemi-portrait-hero.png"
                  alt="Oluwakemi Ojegbile"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Oluwakemi Ojegbile
                </p>
                <p className="text-xs text-(--fg-muted)">
                  Senior Frontend Engineer · Open to Remote Worldwide
                </p>
              </div>
            </div>
            <p className="font-heading text-[0.8rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
              How I typically help
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <p>
                  Partnering with product and design to turn fuzzy requirements
                  into crisp, testable frontend work that ships on predictable
                  timelines.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <p>
                  Establishing component architectures and design systems that
                  keep delivery fast while preserving visual and behavioural
                  consistency.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <p>
                  Leading engineers through code reviews, pairing, and mentoring
                  so the team as a whole can take on increasingly complex work.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <p>
                  Raising the bar on accessibility, observability, and
                  performance so you ship experiences that feel trustworthy and
                  resilient.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

