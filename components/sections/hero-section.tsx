"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Section } from "@/components/section";
import { Badge, Button, MetricPill, TechTag } from "@/components/ui/primitives";

const CORE_TECH = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Redux",
  "Jest",
  "RTL",
];

const textVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const portraitVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], // ✅ fix
    },
  },
};

export function HeroSection() {
  return (
    <Section id="hero">
      <div className="glass-panel relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-[-120px] h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="absolute -right-10 bottom-[-120px] h-56 w-56 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute inset-x-10 inset-y-8 rounded-[30px] border border-white/5" />
          <div className="hero-orbiting-glow" />
        </div>

        <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:items-start">
          <motion.div
            className="space-y-6"
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            <motion.div variants={textItem}>
              <Badge>Senior Frontend Engineer · Team Lead</Badge>
            </motion.div>

            <motion.h1
              variants={textItem}
              className="font-heading text-3xl leading-tight text-slate-50 sm:text-4xl md:text-[2.6rem] md:leading-[1.1]"
            >
              I design and ship frontend systems that feel fast, trustworthy,
              and production-ready on day one.
            </motion.h1>

            <motion.p
              variants={textItem}
              className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-[0.98rem]"
            >
              I&apos;m{" "}
              <span className="bg-linear-to-r from-indigo-300 via-pink-300 to-sky-300 bg-clip-text font-semibold text-transparent">
                Oluwakemi Ojegbile
              </span>
              , a Senior Frontend Engineer open to remote opportunities
              worldwide, partnering with teams across any domain: SaaS, Fintech,
              Health, E-commerce, personal sites, and beyond, to turn complex
              products into calm, high-performing interfaces. I lead teams,
              shape architecture, and obsess over the details that move revenue,
              reliability, and developer velocity.
            </motion.p>

            <motion.div
              variants={textItem}
              className="flex flex-wrap items-center gap-3"
            >
              <Button href="#projects" size="lg" className="button-glow">
                View featured work
              </Button>
              <Button href="#contact" variant="ghost" size="lg">
                Contact for remote roles
              </Button>
            </motion.div>

            <motion.div
              variants={textItem}
              className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400"
            >
              <span className="font-medium text-slate-300">
                Frontend core stack:
              </span>
              <div className="flex flex-wrap gap-2">
                {CORE_TECH.map((tech) => (
                  <TechTag key={tech} label={tech} />
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.aside
            className="space-y-4 rounded-3xl bg-slate-950/40 p-4 ring-1 ring-slate-800/80 backdrop-blur"
            variants={portraitVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            <motion.div
              className="relative flex justify-center pb-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
            >
              <div className="portrait-glow" />
              <div className="hero-portrait-ring" />
              <div className="relative h-36 w-36 overflow-hidden rounded-3xl border border-indigo-500/50 bg-slate-900/80 float-slow shadow-[0_20px_50px_rgba(15,23,42,0.85)] sm:h-40 sm:w-40 md:h-44 md:w-44">
                <Image
                  src="/oluwakemi-portrait-hero.png"
                  alt="Portrait of Oluwakemi Ojegbile"
                  fill
                  priority
                  sizes="(min-width: 768px) 176px, 144px"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 text-xs text-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.8)]">
              <p className="mb-2 font-heading text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Role fit
              </p>
              <p className="text-sm text-slate-200">
                Senior Frontend Engineer & Team Lead specialising in{" "}
                <span className="font-semibold text-indigo-300">
                  React · TypeScript · design systems
                </span>{" "}
                open to all kinds of products: SaaS, Fintech, Health,
                E-commerce, personal sites, and more.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <MetricPill label="Experience" value="6+ years shipping UIs" />
              <MetricPill
                label="Performance"
                value="Up to 65% faster frontends"
              />
              <MetricPill
                label="Quality"
                value="50% fewer deployment defects"
              />
              <MetricPill label="Leadership" value="Led 5 engineers" />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="font-medium text-slate-300">
                Currently open to:
              </span>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-emerald-300 ring-1 ring-emerald-400/40">
                Remote · Senior / Lead Frontend · All product types
              </span>
            </div>
          </motion.aside>
        </div>
      </div>
    </Section>
  );
}
