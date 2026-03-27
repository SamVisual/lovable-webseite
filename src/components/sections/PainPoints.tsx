"use client";

import { motion } from "framer-motion";
import { Monitor, Banknote, Clock, Smartphone } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";
import { PAIN_POINTS } from "@/lib/constants";

const iconMap = {
  Monitor,
  Banknote,
  Clock,
  Smartphone,
} as const;

export default function PainPoints() {
  return (
    <SectionWrapper className="bg-surface-alt">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          Kommt dir das bekannt vor?
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          Du bist nicht allein. Viele KMU-Inhaber kennen diese Probleme.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PAIN_POINTS.map((item, i) => {
          const Icon = iconMap[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="h-full">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{item.text}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-12 text-center text-lg font-medium text-accent">
        Das muss nicht so sein. ↓
      </p>
    </SectionWrapper>
  );
}
