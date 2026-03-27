"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
}

export default function SectionWrapper({ children, id, className = "", dark = false }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`px-4 py-16 md:py-24 lg:py-32 ${
        dark ? "bg-primary text-text-on-dark" : ""
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  );
}
