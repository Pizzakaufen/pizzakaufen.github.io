import { LegalPage } from '../components/LegalPage';
import { handles, identity, links } from '../config/site.config';

export default function Privacy() {
  return (
    <LegalPage
      pageKey="privacy"
      breadcrumb="Datenschutz"
      heading="Datenschutzerklärung"
      intro="Diese Website ist eine statische Seite ohne Nutzerkonten, Formulare und ohne Analyse-Tracking."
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
          an einem sicheren und störungsfreien Betrieb.
        </p>
      </section>

      <section aria-labelledby="cookies">
        <h2 id="cookies">Cookies und Tracking</h2>
        <p>
          Es werden keine Analyse- oder Tracking-Cookies gesetzt. Die Einstellungen für Farbschema
          und reduzierte Animationen werden ausschließlich lokal im Browser (localStorage)
          gespeichert und nicht an einen Server übertragen.
        </p>
      </section>

      <section aria-labelledby="fonts">
        <h2 id="fonts">Externe Schriftarten</h2>
        <p>
          Die Schriftarten Bricolage Grotesque, Figtree und IBM Plex Mono werden von Google Fonts
          geladen. Dabei wird die IP-Adresse an Google übertragen. Wer das vermeiden möchte, kann
          die Schriftarten lokal hosten und die externen Font-Links in den HTML-Dateien ersetzen.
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

      <section aria-labelledby="rechte">
        <h2 id="rechte">Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch sowie ein Beschwerderecht bei einer
          Datenschutz-Aufsichtsbehörde.
        </p>
      </section>
    </LegalPage>
  );
}
