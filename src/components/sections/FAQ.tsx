"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import AccordionItem from "@/components/ui/AccordionItem";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  return (
    <SectionWrapper id="faq">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
            Häufige Fragen
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            Alles, was du wissen musst — kurz und ehrlich beantwortet.
          </p>
        </div>

        <div className="mt-12">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
