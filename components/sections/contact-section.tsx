import { Section } from "@/components/section";
import {
  Button,
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
} from "@/components/ui/primitives";

const EMAIL = "mailto:oluwakemiojegbile@gmail.com";
const GITHUB = "https://github.com/Oluwakemi-Ojegbile";
const LINKEDIN =
  "https://linkedin.com/in/oluwakemi-ojegbile-6a932034b";

export function ContactSection() {
  return (
    <Section id="contact">
      <div className="glass-section px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
          <div>
            <SectionEyebrow>Contact</SectionEyebrow>
            <SectionTitle>
              Ready to strengthen your frontend practice.
            </SectionTitle>
            <SectionSubcopy>
              I&apos;m open to fully remote Senior or Lead Frontend roles with
              product-focused teams anywhere in the world. Whether you&apos;re
              building SaaS, Fintech, Health, E-commerce, or any other kind of
              product, or you need a polished personal or business website, I&apos;d
              love to talk.
            </SectionSubcopy>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href={EMAIL} size="lg">
                Email me about a role
              </Button>
              <Button
                href="/Oluwakemi-Ojegbile-Resume.pdf"
                variant="ghost"
                size="lg"
              >
                Download résumé (PDF)
              </Button>
            </div>
          </div>

          <aside
            className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/50 p-5 text-sm text-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.9)]"
            aria-label="Key links"
          >
            <p className="font-heading text-[0.85rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Quick access
            </p>
            <ul className="space-y-3 text-xs">
              <li>
                <a
                  href={EMAIL}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:text-indigo-300 hover:underline"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    Email:{" "}
                    <span className="font-medium">
                      oluwakemiojegbile@gmail.com
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View GitHub profile"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:text-indigo-300 hover:underline"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span>GitHub: Oluwakemi-Ojegbile</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View LinkedIn profile"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:text-indigo-300 hover:underline"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>LinkedIn: /oluwakemi-ojegbile-6a932034b</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </Section>
  );
}

