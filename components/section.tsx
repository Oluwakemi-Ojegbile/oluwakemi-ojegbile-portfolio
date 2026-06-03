"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";
import clsx from "clsx";

const baseVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
};

export function Section({
  id,
  className,
  children,
  as: Tag = "section",
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={baseVariants}
      className={clsx("section-padding", className)}
    >
      <div className="container-grid">
        <Tag>{children}</Tag>
      </div>
    </motion.section>
  );
}

