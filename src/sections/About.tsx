import { focusAreas, interests, profileFacts, site, timeline } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section id="about" className="section section-rule">
      <div className="container-page">
        <SectionHeading label="01 — Profil" title="Über mich" text={site.about} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="space-y-5 text-[color:var(--color-text-muted)]">
            <p>{site.statement}</p>
            <p>{site.experienceNote}</p>
            <p>{site.goals}</p>
          </div>

          <dl>
            {profileFacts.map((row, i) => (
              <Reveal key={row.label} delay={i * 50}>
                <div className="stack-row">
                  <dt className="mono-label">{row.label}</dt>
                  <dd className="font-medium" style={{ fontSize: 'var(--text-sm)' }}>
                    {row.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 60}>
              <article className="border-l-2 border-[color:var(--accent-color)] pl-5">
                <h3 className="font-display font-semibold" style={{ fontSize: 'var(--text-base)' }}>
                  {area.title}
                </h3>
                <p
                  className="mt-2 text-[color:var(--color-text-muted)]"
                  style={{ fontSize: 'var(--text-sm)' }}
                >
                  {area.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h3 className="mono-label">Werdegang</h3>
            <ol className="mt-6 space-y-7">
              {timeline.map((entry, i) => (
                <Reveal key={`${entry.kind}-${entry.title}`} delay={i * 50}>
                  <li>
                    <p className="mono-label">{entry.kind}</p>
                    <p className="mt-1.5 font-display font-semibold" style={{ fontSize: 'var(--text-base)' }}>
                      {entry.title}
                      {entry.place ? (
                        <span className="font-sans font-normal text-[color:var(--color-text-muted)]">
                          {' '}
                          · {entry.place}
                        </span>
                      ) : null}
                    </p>
                    <p
                      className="mt-1 text-[color:var(--color-text-muted)]"
                      style={{ fontSize: 'var(--text-sm)' }}
                    >
                      {entry.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mono-label">Interessen</h3>
            <ul className="mt-5 flex flex-wrap gap-2" style={{ fontSize: 'var(--text-sm)' }}>
              {interests.map((item) => (
                <li key={item}>
                  <span className="badge">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
