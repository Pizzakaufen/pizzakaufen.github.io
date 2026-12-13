import { LegalPage } from '../components/LegalPage';
import { handles, identity, links } from '../config/site.config';

export default function Imprint() {
  return (
    <LegalPage
      pageKey="imprint"
      breadcrumb="Impressum"
      heading="Impressum"
      intro="Anbieterkennzeichnung dieser Website nach § 5 DDG."
    >
      <section aria-labelledby="anbieter">
        <h2 id="anbieter">Angaben gemäß § 5 DDG</h2>
        <address>
          {identity.fullName}
          <br />
          <span className="placeholder-gap">Anschrift wird ergänzt</span>
          <br />
          {identity.locality}, Deutschland
        </address>
      </section>

      <section aria-labelledby="kontakt">
        <h2 id="kontakt">Kontakt</h2>
        <p>
          E-Mail: <a href={links.email}>{handles.email}</a>
        </p>
      </section>

      <section aria-labelledby="verantwortlich">
        <h2 id="verantwortlich">Verantwortlich für den Inhalt</h2>
        <p>
          {identity.fullName}, {identity.locality}.
        </p>
      </section>

      <section aria-labelledby="angebot">
        <h2 id="angebot">Art des Angebots</h2>
        <p>
          Diese Website ist eine persönliche Informationsseite. Es werden hier keine Waren oder
          bezahlten Dienste verkauft, keine Abonnements angeboten und keine Zahlungen
          entgegengenommen. Es fallen keine versteckten Gebühren an. Bewertungen oder Testimonials
          werden nicht dargestellt.
        </p>
      </section>

      <section aria-labelledby="haftung">
        <h2 id="haftung">Haftung für Inhalte und Links</h2>
        <p>
          Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die Richtigkeit,
          Vollständigkeit und Aktualität der Inhalte kann keine Gewähr übernommen werden. Für die
          Inhalte externer Links sind ausschließlich deren Betreiber verantwortlich.
        </p>
      </section>

      <section aria-labelledby="urheberrecht">
        <h2 id="urheberrecht">Urheberrecht</h2>
        <p>
          Die auf dieser Website veröffentlichten Inhalte und Werke unterliegen dem deutschen
          Urheberrecht. Favicons und das Social-Share-Bild sind eigene Grafiken. Vervielfältigung
          oder Verbreitung außerhalb der gesetzlich erlaubten Fälle bedürfen der Zustimmung des
          Autors.
        </p>
      </section>
    </LegalPage>
  );
}
