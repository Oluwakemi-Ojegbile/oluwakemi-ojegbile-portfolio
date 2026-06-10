"use client";

import * as React from "react";
import clsx from "clsx";
import { motion, Variants } from "framer-motion";

const eyebrowVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      className="mb-2 inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-white"
      variants={eyebrowVariants}
    >
      <span className="inline-flex h-[1px] w-4 bg-indigo-400/70" />
      {children}
    </motion.p>
  );
}

export function SectionTitle({
  children,
  as: Tag = "h2",
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={clsx(
        "font-heading text-xl leading-tight text-slate-50 sm:text-2xl md:text-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function SectionSubcopy({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={clsx(
        "mt-2 max-w-xl text-xs leading-relaxed text-slate-400 md:text-sm",
        className,
      )}
    >
      {children}
    </p>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center rounded-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
    size === "lg"
      ? "h-11 px-6 text-xs md:h-12 md:px-7 md:text-sm"
      : "h-10 px-5 text-[0.68rem] md:text-xs",
    variant === "primary" &&
      "bg-indigo-500 text-slate-50 shadow-[0_18px_45px_rgba(79,70,229,0.55)] hover:bg-indigo-400",
    variant === "ghost" &&
      "border border-slate-700/70 bg-slate-950/40 text-slate-200 shadow-sm hover:border-slate-400/80 hover:bg-slate-900/80",
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-2 py-0.5 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-indigo-200",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-2xl border border-slate-800/80 bg-slate-950/40 px-3 py-2 text-left shadow-[0_12px_30px_rgba(15,23,42,0.6)]">
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </span>
      <span className="font-heading text-xs font-semibold text-slate-50">
        {value}
      </span>
    </div>
  );
}

export function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-900/70 px-2 py-0.5 text-[0.62rem] text-slate-300 ring-1 ring-slate-700/70">
      {label}
    </span>
  );
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-slate-800/80 bg-slate-950/95 p-5 shadow-2xl md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-slate-700/70 text-slate-400 hover:text-white transition-colors">
          ✕
        </button>
        {children}
      </motion.div>
    </div>
  );
}
