"use client";
import { Section } from "@/components/section";
import { useEffect, useState } from "react";
import {
  Badge,
  Modal,
  SectionEyebrow,
  SectionSubcopy,
  SectionTitle,
  TechTag,
} from "@/components/ui/primitives";

type Project = {
  name: string;
  domain: string;
  problem: string;
  solution: string;
  architecture: string;
  performance: string;
  outcome: string;
  tech: string[];
};

const PROJECTS: Project[] = [
  {
    name: "8MEDICALS",
    domain: "Emergency Medical System Platform",
    problem:
      "Fragmented patient information and slow response times across emergency stakeholders made it hard to coordinate care.",
    solution:
      "Designed and built a responsive, clinician-friendly interface for triaging, tracking, and updating emergency cases in real time.",
    architecture:
      "Modular React architecture with route-based layouts, shared form primitives, and a domain-driven folder structure to keep growth manageable.",
    performance:
      "Introduced lazy loading for non-critical views, memoised heavy components, and optimised API calls, improving perceived performance by up to 65%.",
    outcome:
      "Enabled faster case handovers, clearer visibility for operations teams, and reduced friction for clinicians working across devices.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    name: "NIBSS Admin Dashboard",
    domain: "Fintech Platform",
    problem:
      "Internal teams needed a single view into transaction health, risk, and configuration without wading through legacy tools.",
    solution:
      "Led the frontend build of an admin experience with robust filtering, granular permissions, and high-signal dashboards for financial operations.",
    architecture:
      "Implemented a reusable widget and layout system, centralised data-fetching hooks, and a clear separation between presentation and domain logic.",
    performance:
      "Optimised data grids, introduced virtualised lists for large datasets, and used caching layers to keep interactions responsive.",
    outcome:
      "Improved time-to-insight for operations teams and reduced support escalations by surfacing the right data in the right context.",
    tech: ["React", "TypeScript", "SCSS", "Redux", "Charting libraries"],
  },
  {
    name: "Tumatt Kitchen App",
    domain: "Food Ordering Experience",
    problem:
      "Customers found it difficult to navigate menus and complete orders quickly on mobile, leading to abandoned carts.",
    solution:
      "Crafted a mobile-first ordering flow focused on clarity, fast feedback, and minimal friction from discovery to checkout.",
    architecture:
      "Component library for menus, modifiers, and cart interactions, backed by shared state and form utilities for consistent behaviour.",
    performance:
      "Applied bundle analysis, asset optimisation, and interaction audits to keep the experience smooth on low-end devices.",
    outcome:
      "Increased completed orders and reduced drop-off by making the experience predictable, legible, and responsive.",
    tech: ["React", "JavaScript (ES6+)", "Styled Components / CSS-in-JS"],
  },
  {
    name: "Whispa Health Platform",
    domain: "Digital Health Platform",
    problem:
      "Users needed a private, trustworthy way to access health content and services without wrestling with clunky interfaces.",
    solution:
      "Collaborated with product and design to deliver flows that made complex health journeys feel simple, safe, and guided.",
    architecture:
      "Reusable layout primitives, accessible form patterns, and a design system tuned for clarity, trust, and consistency.",
    performance:
      "Implemented route-level code splitting, image optimisation, and caching to keep sensitive flows fast and resilient.",
    outcome:
      "Improved engagement across key journeys and reduced support friction, while upholding accessibility and privacy expectations.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    name: "AI Directory Admin",
    domain: "Admin Dashboard for AI Directory Platform",
    problem:
      "Need to manage AI tools, users, sellers, and platform operations including tool listings, user management, marketplace, reviews, and admin controls.",
    solution:
      "Built a comprehensive admin dashboard with tool management, user profiles, seller dashboard, role-based access control, audit logging, and settings management for the AI Directory platform.",
    architecture:
      "React 18 with TypeScript, Vite, Tailwind CSS, React Router, Redux Toolkit for state management, and RTK Query for data fetching and caching.",
    performance:
      "Utilized RTK Query for efficient data fetching and caching, optimized database queries, and implemented lazy loading for non-critical views to maintain responsiveness.",
    outcome:
      "Enabled efficient platform management including tool listings oversight, user engagement tracking, marketplace operations control, and administrative functions with role-based access and audit trails.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Redux Toolkit",
      "RTK Query",
    ],
  },
  {
    name: "AI Directory Users",
    domain: "AI Tools Discovery and Marketplace",
    problem:
      "Users needed an easy way to discover the right AI tools, while sellers needed a platform to sell AI products, prompts, materials, and templates.",
    solution:
      "Developed a React + TypeScript + Vite + RTK Query platform enabling users to search and discover AI tools, and sellers to list and sell AI products, prompts, materials, and templates.",
    architecture:
      "React 18 with TypeScript, Vite build tool, Tailwind CSS for styling, and RTK Query for data fetching and state management.",
    performance:
      "Leveraged Vite's fast build times and RTK Query's caching mechanisms for efficient data fetching and optimal user experience.",
    outcome:
      "Created a functional platform for AI tool discovery and marketplace transactions, facilitating connections between AI tool seekers and providers.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "RTK Query"],
  },
  {
    name: "Mofi Admin",
    domain: "Admin Dashboard Template",
    problem:
      "Need for a modern admin dashboard template built with React and TypeScript, featuring specific tools for API interception, styling, and testing.",
    solution:
      "Created a REACT-TYPESCRIPT-TEMPLATE admin dashboard using React 18.3.1, React Router Dom for routing, Axios for API interception, TailwindCSS for styling, and MSW for API mocking in tests.",
    architecture:
      "Bootstrapped with Create React App, utilizing Axios for API request/response interception, TailwindCSS for utility-first styling, and MSW (Mock Service Worker) for mocking API calls during testing.",
    performance:
      "Implemented efficient API interception with Axios and optimized styling with TailwindCSS for rapid UI development and testing.",
    outcome:
      "Delivered a clean, maintainable admin dashboard template with modern React practices, type safety, and comprehensive testing capabilities.",
    tech: [
      "React",
      "TypeScript",
      "React Router Dom",
      "Axios",
      "TailwindCSS",
      "MSW",
    ],
  },
  {
    name: "Stitchhouse",
    domain: "E-commerce Platform",
    problem:
      "Need for a full-featured e-commerce platform with admin, seller, and user functionalities, built with modern React ecosystem tools.",
    solution:
      "Developed a comprehensive e-commerce platform featuring React, TypeScript, VITE, React Query, React Hook Form, Zod, and Tailwind CSS, with separate modules for admin, seller, and user features.",
    architecture:
      "Modular architecture with features separated into admin, seller, user, and shared modules; Zustand for state management; reusable UI components, hooks, utilities, and validation schemas using Zod.",
    performance:
      "Utilized React Query for efficient server state management, React Hook Form for performant form handling, and Vite for fast development builds.",
    outcome:
      "Built a scalable e-commerce platform with distinct admin, seller, and user experiences, featuring robust form validation, efficient data fetching, and modern UI/UX.",
    tech: [
      "React",
      "TypeScript",
      "VITE",
      "React Query",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
    ],
  },
  {
    name: "HRMS - Human Resource Management System",
    domain: "Human Resource Management",
    problem:
      "Organizations needed a comprehensive system to manage employee information, roles and permissions, leave requests, department management, and other HR functions.",
    solution:
      "Developed a Human Resource Management System (HRMS) with multi-step forms, role-based access control, employee and department management, authentication hooks, responsive UI components, and backend API integration.",
    architecture:
      "React with TypeScript, Redux Toolkit for state management, Tailwind CSS for styling, Tanstack React Query for data fetching, Vite for build tooling, Jest for testing, and Motion for animations.",
    performance:
      "Leveraged Redux Toolkit for efficient state updates, Tanstack React Query for optimized data fetching and caching, and Vite for rapid development cycles.",
    outcome:
      "Delivered a complete HRM system enabling organizations to efficiently manage employee lifecycles, access controls, time-off requests, and department structures with a responsive interface.",
    tech: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Tanstack React Query",
      "Vite",
      "Jest",
      "Motion",
    ],
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <Section id="projects">
      <div className="space-y-8">
        <header className="max-w-3xl">
          <SectionEyebrow>Selected Work</SectionEyebrow>
          <SectionTitle>Selected work across industries.</SectionTitle>
          <SectionSubcopy>
            These projects highlight how I think about frontend architecture,
            collaboration, and impact across various industries including
            healthcare, fintech, AI tools, e-commerce, and enterprise software.
            Details like performance numbers and internal metrics can be shared
            in conversation where appropriate.
          </SectionSubcopy>
        </header>

        <div className="flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
          {PROJECTS.map((project, index) => (
            <article
              key={`${project.name}-${index}`}
              onClick={() => setSelectedProject(project)}
              className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-[0_22px_55px_rgba(15,23,42,0.95)] md:p-8 cursor-pointer hover:bg-slate-900/90 transition-colors"
            >
              {/* Decorative background layer */}
              <div className="pointer-events-none absolute inset-0 opacity-60">
                <div className="absolute inset-6 rounded-[28px] border border-white/5" />
                <div className="absolute -right-10 top-[-60px] h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
              </div>

              <div className="relative space-y-3">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <h3 className="font-heading text-lg font-bold text-white">
                    {project.name}
                  </h3>
                  <Badge>{project.domain}</Badge>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                      Problem
                    </h4>
                    <p className="text-sm text-slate-200">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                      Solution
                    </h4>
                    <p className="text-sm text-slate-200">{project.solution}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                      Architecture decisions
                    </h4>
                    <p className="text-sm text-slate-200">
                      {project.architecture}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                      Performance &amp; outcomes
                    </h4>
                    <p className="text-sm text-slate-200">
                      {project.performance}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-slate-700/80 pt-5">
                  <div className="flex flex-wrap justify-center gap-2">
                    {project.tech.map((t) => (
                      <TechTag key={t} label={t} />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
                    <a
                      href="https://github.com/Oluwakemi-Ojegbile"
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-300 underline hover:text-indigo-200"
                    >
                      GitHub (selected repos)
                    </a>
                    <span className="text-slate-400">
                      Detailed walkthroughs available on request.
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal open={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-white">
                {selectedProject.name}
              </h2>
              <Badge>{selectedProject.domain}</Badge>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                  Problem
                </h3>
                <p className="text-sm text-slate-200">
                  {selectedProject.problem}
                </p>
              </div>
              <div>
                <h3 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                  Solution
                </h3>
                <p className="text-sm text-slate-200">
                  {selectedProject.solution}
                </p>
              </div>
              <div>
                <h3 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                  Architecture decisions
                </h3>
                <p className="text-sm text-slate-200">
                  {selectedProject.architecture}
                </p>
              </div>
              <div>
                <h3 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                  Performance &amp; outcomes
                </h3>
                <p className="text-sm text-slate-200">
                  {selectedProject.performance}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedProject.outcome}
                </p>
              </div>
              <div>
                <h3 className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-indigo-300">
                  Tech stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <TechTag key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
