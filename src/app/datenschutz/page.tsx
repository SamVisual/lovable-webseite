import { SITE_CONFIG } from "@/lib/constants";
import Footer from "@/components/layout/Footer";

export default function Datenschutz() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-4 py-24 md:py-32">
        <a
          href="/"
          className="mb-8 inline-flex items-center text-sm text-accent hover:underline"
        >
          ← Zurück zur Startseite
        </a>

        <h1 className="text-3xl font-bold text-primary md:text-4xl">Datenschutzerklärung</h1>

        <div className="prose prose-gray mt-8 max-w-none space-y-6">
          {/* TODO: Ersetze alle Platzhalter und passe die Datenschutzerklärung an die tatsächlichen Gegebenheiten an */}

          <section>
            <h2 className="text-xl font-semibold text-primary">
              1. Datenschutz auf einen Blick
            </h2>
            <h3 className="text-lg font-medium text-primary">Allgemeine Hinweise</h3>
            <p className="text-text-secondary leading-relaxed">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit deinen
              personenbezogenen Daten passiert, wenn du diese Website besuchst.
              Personenbezogene Daten sind alle Daten, mit denen du persönlich identifiziert
              werden kannst.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              2. Verantwortliche Stelle
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {SITE_CONFIG.name}
              <br />
              [Straße Hausnummer]
              <br />
              [PLZ] Münster
              <br />
              E-Mail: {SITE_CONFIG.email}
              <br />
              Telefon: {SITE_CONFIG.phone}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              3. Datenerfassung auf dieser Website
            </h2>
            <h3 className="text-lg font-medium text-primary">Kontaktformular</h3>
            <p className="text-text-secondary leading-relaxed">
              Wenn du uns per Kontaktformular Anfragen zukommen lässt, werden deine Angaben
              aus dem Anfrageformular inklusive der von dir dort angegebenen Kontaktdaten
              zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
              gespeichert. Diese Daten geben wir nicht ohne deine Einwilligung weiter.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
              DSGVO, sofern deine Anfrage mit der Erfüllung eines Vertrags zusammenhängt
              oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen
              übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an
              der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit.
              f DSGVO) oder auf deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              4. Hosting
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {/* TODO: Hosting-Anbieter eintragen */}
              Diese Website wird bei [Hosting-Anbieter] gehostet. Details entnehmen Sie der
              Datenschutzerklärung des Anbieters.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              5. Deine Rechte
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Du hast jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger
              und Zweck deiner gespeicherten personenbezogenen Daten zu erhalten. Du hast
              außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
              Wenn du eine Einwilligung zur Datenverarbeitung erteilt hast, kannst du diese
              Einwilligung jederzeit für die Zukunft widerrufen. Außerdem hast du das Recht,
              unter bestimmten Umständen die Einschränkung der Verarbeitung deiner
              personenbezogenen Daten zu verlangen.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Hierzu sowie zu weiteren Fragen zum Thema Datenschutz kannst du dich jederzeit
              an uns wenden.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary">
              6. SSL-Verschlüsselung
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Diese Seite nutzt aus Sicherheitsgründen eine SSL-Verschlüsselung. Eine
              verschlüsselte Verbindung erkennst du daran, dass die Adresszeile des Browsers
              von &quot;http://&quot; auf &quot;https://&quot; wechselt und an dem Schloss-Symbol in deiner
              Browserzeile.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
