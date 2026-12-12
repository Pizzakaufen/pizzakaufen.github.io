import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section section-rule">
      <div className="container-page">
        <SectionHeading
          label="03 — Arbeit"
          title="Projekte"
          text="Eine Auswahl an Dingen, die ich gebaut habe oder gerade baue."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {featured.map((project, i) => (
            <Reveal key={project.name} delay={i * 80}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-10 border-t border-[color:var(--color-border)] pt-10">
            {rest.map((project, i) => (
              <Reveal key={project.name} delay={i * 60}>
                <article className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
                  <div>
                    <p className="mono-label">{project.status}</p>
                    <h3
                      className="font-display mt-3 font-bold"
                      style={{ fontSize: 'var(--text-lg)' }}
                    >
                      {project.name}
                    </h3>
                    <p
                      className="mt-3 text-[color:var(--color-text-muted)]"
                      style={{ fontSize: 'var(--text-sm)', maxWidth: '42ch' }}
                    >
                      {project.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <li key={t}>
                          <span className="badge">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.details && project.details.length > 0 && (
                    <ul
                      className="space-y-3 self-center text-[color:var(--color-text-muted)]"
                      style={{ fontSize: 'var(--text-sm)' }}
                    >
                      {project.details.map((detail) => (
                        <li key={detail} className="flex gap-3 border-b border-[color:var(--color-border)] pb-3 last:border-0 last:pb-0">
                          <span
                            className="mt-[0.65em] h-px w-4 shrink-0"
                            style={{ background: 'var(--accent-color)' }}
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
