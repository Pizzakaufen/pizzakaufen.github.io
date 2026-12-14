import { skillGroups } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="section band band-alt">
      <div className="container-page">
        <SectionHeading
          label="02 — Stack"
          title="Skills"
          text="Technologien, mit denen ich regelmäßig arbeite — ohne Prozentbalken, dafür ehrlich sortiert."
        />

        <div className="mt-14">
          {skillGroups.map((group, i) => (
            <Reveal key={group.group} delay={i * 45}>
              <div className="index-row md:!grid-cols-[14rem_minmax(0,1fr)]">
                <div>
                  <h3 className="font-display font-semibold" style={{ fontSize: 'var(--text-base)' }}>
                    {group.group}
                  </h3>
                  {group.note ? (
                    <p
                      className="mt-1 text-[color:var(--color-text-faint)]"
                      style={{ fontSize: 'var(--text-xs)' }}
                    >
                      {group.note}
                    </p>
                  ) : null}
                </div>
                <p
                  className="font-mono text-[color:var(--color-text-muted)]"
                  style={{ fontSize: 'var(--text-sm)', letterSpacing: '0.02em' }}
                >
                  {group.items.join('  ·  ')}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
