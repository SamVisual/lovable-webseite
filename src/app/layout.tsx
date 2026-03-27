import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  /* TODO: Ersetze [DEIN NAME] mit echtem Namen */
  title: `Webdesign für KMU | Professionelle Webseite in 3 Tagen ab 200 € — ${SITE_CONFIG.name}`,
  description:
    "Professionelle Webseiten für kleine und mittlere Unternehmen. Modern, responsive, SEO-optimiert. Festpreis 200 €. Fertig in 3 Tagen. Webdesign aus Münster.",
  keywords: [
    "Webdesign Münster",
    "Webseite erstellen lassen",
    "Webdesign KMU",
    "günstige Webseite",
    "Webseite für Handwerker",
    "Webdesign Freelancer",
    "responsive Webdesign",
  ],
  openGraph: {
    title: `Professionelle Webseite in 3 Tagen ab 200 € — ${SITE_CONFIG.name}`,
    description:
      "Moderne Webseiten für KMU. Kein Technik-Stress, keine versteckten Kosten. Festpreis 200 €.",
    type: "website",
    locale: "de_DE",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap"
          rel="stylesheet"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              /* TODO: Ersetze Platzhalter mit echten Daten */
              name: SITE_CONFIG.name,
              description:
                "Professionelle Webseiten für kleine und mittlere Unternehmen. Festpreis 200 €. Fertig in 3 Tagen.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Münster",
                addressRegion: "NRW",
                addressCountry: "DE",
              },
              email: SITE_CONFIG.email,
              telephone: SITE_CONFIG.phone,
              priceRange: "€",
              areaServed: "DE",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
