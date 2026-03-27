"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { PROCESS_STEPS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export default function Process() {
  return (
    <SectionWrapper id="ablauf" className="bg-surface-alt">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          So einfach geht&apos;s
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          In 3 Schritten zu deiner neuen Webseite
        </p>
      </div>

      <div className="relative mt-16">
        {/* Connector line (desktop) */}
        <div className="absolute left-1/2 top-8 hidden h-0.5 w-2/3 -translate-x-1/2 bg-gradient-to-r from-accent/20 via-accent to-accent/20 lg:block" />

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              {/* Step number */}
              <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white text-xl font-bold shadow-lg shadow-accent-glow">
                {step.step}
              </div>

              {/* Background number */}
              <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-[120px] font-bold text-primary/[0.03] leading-none select-none">
                {step.step}
              </span>

              <span className="mb-2 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                {step.day}
              </span>
              <h3 className="mt-2 text-xl font-bold text-primary">{step.title}</h3>
              <p className="mt-2 text-text-secondary leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Button href="#kontakt" size="lg">
          Jetzt starten
          <ArrowRight size={18} className="ml-2" />
        </Button>
      </div>
    </SectionWrapper>
  );
}
