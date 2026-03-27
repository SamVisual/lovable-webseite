import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          {/* Brand */}
          <div>
            {/* TODO: Ersetze mit echtem Logo */}
            <span className="text-xl font-bold text-primary font-serif tracking-tight">
              {SITE_CONFIG.name}
            </span>
            <p className="mt-2 flex items-center justify-center gap-1 text-sm text-text-muted md:justify-start">
              <MapPin size={14} />
              {SITE_CONFIG.locationFull}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex gap-6">
            <a
              href="/impressum"
              className="text-sm text-text-muted transition-colors hover:text-accent"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              className="text-sm text-text-muted transition-colors hover:text-accent"
            >
              Datenschutz
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-text-muted">
          © {SITE_CONFIG.year} {SITE_CONFIG.name}. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
