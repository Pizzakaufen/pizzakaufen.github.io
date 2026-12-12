import { focusAreas, interests, profileFacts, site, timeline } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section id="about" className="section band">
      <div className="container-page">
        <SectionHeading label="01 — Profil" title="Über mich" text={site.about} />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="space-y-5 text-[color:var(--color-text-muted)]">
            <p>{site.statement}</p>
            <p>{site.experienceNote}</p>
            <p>{site.goals}</p>
          </div>

          <dl>
            {profileFacts.map((row, i) => (
              <Reveal key={row.label} delay={i * 40}>
                <div className="index-row">
                  <dt className="mono-label">{row.label}</dt>
                  <dd className="font-medium" style={{ fontSize: 'var(--text-sm)' }}>
                    {row.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 50}>
              <article>
                <p className="mono-label" style={{ color: 'var(--accent-color)' }}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display mt-3 font-semibold" style={{ fontSize: 'var(--text-lg)' }}>
                  {area.title}
                </h3>
                <p
                  className="mt-3 text-[color:var(--color-text-muted)]"
                  style={{ fontSize: 'var(--text-sm)', maxWidth: '36ch' }}
                >
                  {area.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="eyebrow">Werdegang</h3>
            <ol className="mt-8">
              {timeline.map((entry, i) => (
                <Reveal key={`${entry.kind}-${entry.title}`} delay={i * 40}>
                  <li className="index-row !grid-cols-1 md:!grid-cols-[8rem_1fr]">
                    <p className="mono-label">{entry.kind}</p>
                    <div>
                      <p className="font-display font-semibold" style={{ fontSize: 'var(--text-base)' }}>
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
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="eyebrow">Interessen</h3>
            <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-3" style={{ fontSize: 'var(--text-sm)' }}>
              {interests.map((item) => (
                <li key={item} className="text-[color:var(--color-text-muted)]">
                  <span style={{ color: 'var(--accent-color)' }}>/</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
