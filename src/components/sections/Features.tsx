"use client";

import { motion } from "framer-motion";
import { Palette, Smartphone, Zap, Search, Mail, Shield } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { FEATURES } from "@/lib/constants";

const iconMap = {
  Palette,
  Smartphone,
  Zap,
  Search,
  Mail,
  Shield,
} as const;

export default function Features() {
  return (
    <SectionWrapper id="leistungen">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          Was du bekommst
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          Alles was du brauchst, um online professionell aufzutreten.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, i) => {
          const Icon = iconMap[feature.icon];
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group flex gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary">{feature.title}</h3>
                <p className="mt-1 text-sm text-text-secondary leading-relaxed">{feature.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-12 text-center text-lg font-semibold text-primary">
        Und das alles zum Festpreis von{" "}
        <span className="text-accent">200 €</span>.
      </p>
    </SectionWrapper>
  );
}
