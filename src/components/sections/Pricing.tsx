"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { PRICING_FEATURES } from "@/lib/constants";

export default function Pricing() {
  return (
    <SectionWrapper id="preise" className="bg-surface-alt">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          Transparente Preise. Keine Überraschungen.
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          Ein Paket. Ein Preis. Alles drin.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto mt-12 max-w-md"
      >
        <div className="relative overflow-hidden rounded-3xl border-2 border-accent bg-white p-8 md:p-10 shadow-xl shadow-accent/10">
          {/* Glow effect */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-accent/10 blur-[60px]" />

          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Webseiten-Paket
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-5xl font-bold text-primary md:text-6xl">200 €</span>
            <span className="text-text-muted">einmalig, netto</span>
          </div>

          <hr className="my-6 border-border" />

          <ul className="space-y-4">
            {PRICING_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <Check size={18} className="shrink-0 text-accent" strokeWidth={2.5} />
                <span className="text-text-secondary">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="#kontakt" size="lg" className="w-full">
              Jetzt Webseite anfragen
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </div>

          <p className="mt-4 text-center text-xs text-text-muted">
            Ich nehme pro Woche nur 3–4 Projekte an.
          </p>
        </div>
      </motion.div>

      <p className="mt-8 text-center text-text-secondary">
        Brauchst du mehr? Extras wie Blog, Mehrsprachigkeit oder Online-Buchung besprechen wir gerne.
      </p>
    </SectionWrapper>
  );
}
