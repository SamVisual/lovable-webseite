import { SITE_CONFIG } from "@/lib/constants";
import Footer from "@/components/layout/Footer";

export default function Impressum() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-4 py-24 md:py-32">
        <a
          href="/"
          className="mb-8 inline-flex items-center text-sm text-accent hover:underline"
        >
          ← Zurück zur Startseite
        </a>

        <h1 className="text-3xl font-bold text-primary md:text-4xl">Impressum</h1>

        <div className="prose prose-gray mt-8 max-w-none space-y-6">
          {/* TODO: Ersetze alle Platzhalter mit echten Angaben gemäß § 5 TMG */}
          <section>
            <h2 className="text-xl font-semibold text-primary">Angaben gemäß § 5 TMG</h2>
            <p className="text-text-secondary leading-relaxed">
              {SITE_CONFIG.name}
              <br />
              [Straße Hausnummer]
              <br />
              [PLZ] Münster
              <br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">Kontakt</h2>
            <p className="text-text-secondary leading-relaxed">
              E-Mail: {SITE_CONFIG.email}
              <br />
              Telefon: {SITE_CONFIG.phone}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              Umsatzsteuer-Identifikationsnummer
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {/* TODO: USt-IdNr. eintragen */}
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
              <br />
              [USt-IdNr.]
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {SITE_CONFIG.name}
              <br />
              [Straße Hausnummer]
              <br />
              [PLZ] Münster
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">Haftungsausschluss</h2>
            <h3 className="text-lg font-medium text-primary">Haftung für Inhalte</h3>
            <p className="text-text-secondary leading-relaxed">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die
              Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch
              keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG
              für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch
              nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
              überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>
            <h3 className="text-lg font-medium text-primary mt-4">Haftung für Links</h3>
            <p className="text-text-secondary leading-relaxed">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte
              wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch
              keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
              jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
