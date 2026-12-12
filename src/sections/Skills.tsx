import { skillGroups } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="section section-rule">
      <div className="container-page">
        <SectionHeading
          label="02 — Stack"
          title="Skills"
          text="Technologien, mit denen ich regelmäßig arbeite — ohne Prozentbalken, dafür ehrlich sortiert."
        />

        <div className="mt-12">
          {skillGroups.map((group, i) => (
            <Reveal key={group.group} delay={i * 60}>
              <div className="stack-row py-6">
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
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="badge">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
