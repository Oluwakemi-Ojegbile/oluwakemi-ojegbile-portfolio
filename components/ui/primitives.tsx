import * as React from "react";
import clsx from "clsx";

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white">
      <span className="inline-flex h-[1px] w-5 bg-indigo-400/70" />
      {children}
    </p>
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
        "font-heading text-2xl leading-tight text-slate-50 sm:text-3xl md:text-4xl",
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
        "mt-3 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base",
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
      ? "h-11 px-6 text-sm md:h-12 md:px-7 md:text-sm"
      : "h-10 px-5 text-xs md:text-sm",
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
        "inline-flex items-center gap-1 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-indigo-200",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-slate-800/80 bg-slate-950/40 px-4 py-3 text-left shadow-[0_12px_30px_rgba(15,23,42,0.6)]">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        {label}
      </span>
      <span className="font-heading text-lg font-semibold text-slate-50">
        {value}
      </span>
    </div>
  );
}

export function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-900/70 px-3 py-1 text-xs text-slate-300 ring-1 ring-slate-700/70">
      {label}
    </span>
  );
}
