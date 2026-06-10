"use client";

"use client";

import * as React from "react";
import clsx from "clsx";
import { motion, Variants } from "framer-motion";

const baseVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export function Section({
  id,
  className,
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.1 }}
      variants={baseVariants}
      className={clsx("section-padding", className)}
    >
      <div className="container-grid">
        <Tag>{children}</Tag>
      </div>
    </motion.section>
  );
}
