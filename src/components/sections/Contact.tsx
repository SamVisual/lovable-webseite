"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, CheckCircle } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: FormData) {
    const newErrors: Record<string, string> = {};
    const email = form.get("email") as string;
    const message = form.get("message") as string;
    const privacy = form.get("privacy");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Bitte gib eine gültige E-Mail-Adresse ein.";
    }
    if (!message || message.trim().length < 10) {
      newErrors.message = "Bitte schreib mir mindestens ein paar Worte.";
    }
    if (!privacy) {
      newErrors.privacy = "Bitte stimme der Datenschutzerklärung zu.";
    }
    return newErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const newErrors = validate(form);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    // TODO: Formular-Backend anbinden (z.B. Formspree, Netlify Forms, etc.)
    setSubmitted(true);
  }

  return (
    <SectionWrapper id="kontakt" dark>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Bereit für deine neue Webseite?
        </h2>
        <p className="mt-4 text-text-on-dark/80 text-lg">
          Schreib mir eine kurze Nachricht — ich melde mich innerhalb von 24 Stunden.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-xl">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-border-dark bg-primary-light p-8 text-center"
          >
            <CheckCircle size={48} className="mx-auto text-green-400" />
            <h3 className="mt-4 text-xl font-bold text-white">Nachricht gesendet!</h3>
            <p className="mt-2 text-text-on-dark/80">
              Danke für deine Nachricht. Ich melde mich innerhalb von 24 Stunden bei dir.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-on-dark">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Dein Name"
                className="w-full rounded-xl border border-border-dark bg-primary-light px-4 py-3 text-white placeholder:text-text-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-on-dark">
                E-Mail <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                placeholder="deine@email.de"
                className={`w-full rounded-xl border bg-primary-light px-4 py-3 text-white placeholder:text-text-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 ${
                  errors.email ? "border-red-500" : "border-border-dark"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-on-dark">
                Nachricht <span className="text-accent">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Erzähl mir kurz von deinem Projekt…"
                className={`w-full rounded-xl border bg-primary-light px-4 py-3 text-white placeholder:text-text-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 resize-y ${
                  errors.message ? "border-red-500" : "border-border-dark"
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Privacy checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="privacy"
                  className="mt-1 h-4 w-4 rounded border-border-dark accent-accent cursor-pointer"
                />
                <span className="text-sm text-text-on-dark/70">
                  Ich habe die{" "}
                  <a href="/datenschutz" className="text-accent underline hover:text-accent-hover">
                    Datenschutzerklärung
                  </a>{" "}
                  gelesen und stimme zu. <span className="text-accent">*</span>
                </span>
              </label>
              {errors.privacy && (
                <p className="mt-1 text-sm text-red-400">{errors.privacy}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full">
              Nachricht senden
              <Send size={18} className="ml-2" />
            </Button>
          </form>
        )}

        {/* Alternative contact */}
        <div className="mt-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-8">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="flex items-center gap-2 text-sm text-text-on-dark/70 transition-colors hover:text-accent"
          >
            <Mail size={16} />
            {/* TODO: Ersetze mit echter E-Mail */}
            {SITE_CONFIG.email}
          </a>
          <span className="flex items-center gap-2 text-sm text-text-on-dark/70">
            <MapPin size={16} />
            {SITE_CONFIG.locationFull}
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
