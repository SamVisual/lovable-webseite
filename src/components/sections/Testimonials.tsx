"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <SectionWrapper>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          Das sagen meine Kunden
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          Echte Stimmen von zufriedenen Kunden
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial, i) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`relative rounded-2xl border border-border bg-white p-6 md:p-8 ${
              i === 1 ? "md:-translate-y-4" : ""
            }`}
          >
            {/* Quote icon */}
            <Quote
              size={32}
              className="mb-4 text-accent/20"
              strokeWidth={1.5}
            />

            {/* Stars */}
            <div className="mb-4 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  size={16}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            <p className="text-text-secondary leading-relaxed italic">
              &ldquo;{testimonial.quote}&rdquo;
            </p>

            <div className="mt-6 flex items-center gap-3">
              {/* Avatar with initials */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                {testimonial.initials}
              </div>
              <div>
                <p className="font-semibold text-primary text-sm">{testimonial.name}</p>
                <p className="text-xs text-text-muted">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
