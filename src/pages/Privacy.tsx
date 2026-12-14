import { LegalPage } from '../components/LegalPage';
import { handles, identity, links } from '../config/site.config';

export default function Privacy() {
  return (
    <LegalPage
      pageKey="privacy"
      breadcrumb="Datenschutz"
      heading="Datenschutzerklärung"
      intro="Diese Website ist eine statische Informationsseite ohne Nutzerkonten, ohne Formulare, ohne Newsletter und ohne Analyse-Tracking. Es werden nur die technisch notwendigen Daten verarbeitet."
    >
      <section aria-labelledby="verantwortlicher">
        <h2 id="verantwortlicher">Verantwortlicher</h2>
        <p>
          {identity.fullName}, <span className="placeholder-gap">Anschrift wird ergänzt</span>,{' '}
          {identity.locality}
          <br />
          E-Mail: <a href={links.email}>{handles.email}</a>
        </p>
      </section>

      <section aria-labelledby="hosting">
        <h2 id="hosting">Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird über GitHub Pages bereitgestellt (Anbieter: GitHub, Inc., 88 Colin P
          Kelly Jr Street, San Francisco, CA 94107, USA; in der EU vertreten durch GitHub B.V.,
          Keplerstraat 252, 1017 DZ Amsterdam, Niederlande). Beim Aufruf werden technisch notwendige
          Daten verarbeitet: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und
          Betriebssystem. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse
          an einem sicheren und störungsfreien Betrieb. Es werden keine Nutzerprofile für Werbung
          oder Analyse gebildet. Weitere Informationen findest du in der{' '}
          <a
            href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datenschutzerklärung von GitHub
          </a>.
        </p>
      </section>

      <section aria-labelledby="cookies">
        <h2 id="cookies">Cookies und lokale Speicherung</h2>
        <p>
          Es werden keine Cookies gesetzt — weder Tracking- noch Marketing-Cookies. Deshalb wird
          auch kein Cookie-Einwilligungsbanner angezeigt. Theme- und Animations-Einstellungen werden
          ausschließlich lokal im Browser (<code>localStorage</code>) gespeichert und nicht an einen
          Server übertragen. Du kannst diese Einträge jederzeit über die Browser-Einstellungen
          löschen.
        </p>
      </section>

      <section aria-labelledby="datenminimierung">
        <h2 id="datenminimierung">Datenminimierung</h2>
        <p>
          Es gibt keine Registrierung, keine Kontaktformulare und keinen Warenkorb. Es werden keine
          Bestell-, Zahlungs- oder Kontodaten erhoben. Kontakt erfolgt nur über die angegebenen
          externen Kanäle (z.&nbsp;B. E-Mail), wenn du sie selbst nutzt.
        </p>
      </section>

      <section aria-labelledby="fonts">
        <h2 id="fonts">Externe Schriftarten (Drittanbieter)</h2>
        <p>
          Die Schriftarten Bricolage Grotesque, Figtree und IBM Plex Mono werden von Google Fonts
          geladen. Dabei wird deine IP-Adresse an Google (USA) übertragen. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. f DSGVO. Wer das vermeiden möchte, kann die Schriftarten lokal hosten und die
          externen Font-Links in den HTML-Dateien ersetzen.
        </p>
      </section>

      <section aria-labelledby="externe-links">
        <h2 id="externe-links">Externe Links</h2>
        <p>
          Verlinkungen zu GitHub und TikTok werden erst beim Klick aufgerufen. Anschließend gelten
          die Datenschutzbestimmungen der jeweiligen Anbieter. Der Discord-Benutzername wird nur
          angezeigt und nicht verlinkt.
        </p>
      </section>

      <section aria-labelledby="kinder">
        <h2 id="kinder">Kinder und Jugendliche</h2>
        <p>
          Dieses Angebot richtet sich nicht an Kinder. Es werden keine personenbezogenen Daten von
          Minderjährigen bewusst erhoben. Es gibt keine altersbezogenen Dienste oder Accounts.
        </p>
      </section>

      <section aria-labelledby="email-kontakt">
        <h2 id="email-kontakt">Kontakt per E-Mail</h2>
        <p>
          Wenn du mir eine E-Mail schreibst, verarbeite ich deine Angaben nur, um deine Anfrage zu
          beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO), und lösche sie, wenn sie nicht mehr
          benötigt werden.
        </p>
      </section>

      <section aria-labelledby="loeschung">
        <h2 id="loeschung">Auskunft und Löschung</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch sowie ein Beschwerderecht bei einer
          Datenschutz-Aufsichtsbehörde, zum Beispiel bei der Sächsischen Datenschutz- und
          Transparenzbeauftragten. Anfragen zur Auskunft oder Löschung von Server-Logdaten
          (soweit beim Hoster vorhanden und identifizierbar) kannst du per E-Mail an{' '}
          <a href={links.email}>{handles.email}</a> richten. Lokale Einstellungen im Browser löscht
          du selbst über die Speicher- bzw. Website-Daten des Browsers.
        </p>
      </section>
    </LegalPage>
  );
}
