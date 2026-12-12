import { projects, type Project } from '../data/projects';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ExternalIcon, GitHubIcon } from '../components/Icons';

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.demo) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[color:var(--accent-color)]"
          style={{ fontSize: 'var(--text-sm)' }}
          aria-label={`${project.name} auf GitHub ansehen`}
        >
          <GitHubIcon width={16} height={16} />
          GitHub
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[color:var(--accent-color)]"
          style={{ fontSize: 'var(--text-sm)' }}
          aria-label={`Demo von ${project.name} öffnen`}
        >
          <ExternalIcon width={16} height={16} />
          Demo
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="project-band">
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 lg:py-16">
        <p
          className="display leading-none text-[color:var(--accent-color)]"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)' }}
          aria-hidden="true"
        >
          {number}
        </p>

        <div>
          <p className="mono-label">{project.status}</p>
          <h3
            className="font-display mt-3 font-bold tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
          >
            {project.name}
          </h3>
          <p
            className="mt-4 text-[color:var(--color-text-muted)]"
            style={{ fontSize: 'var(--text-base)', maxWidth: '38ch', lineHeight: 1.7 }}
          >
            {project.description}
          </p>
          <p
            className="mt-6 font-mono text-[color:var(--color-text-faint)]"
            style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.04em' }}
          >
            {project.tech.join('  ·  ')}
          </p>
          <ProjectLinks project={project} />
        </div>

        {project.details && project.details.length > 0 && (
          <ol className="space-y-0 self-center">
            {project.details.map((detail, i) => (
              <li
                key={detail}
                className="grid grid-cols-[2rem_1fr] gap-3 border-t border-[color:var(--color-border)] py-3.5 first:border-t-0 first:pt-0"
                style={{ fontSize: 'var(--text-sm)' }}
              >
                <span className="mono-label pt-0.5" style={{ color: 'var(--accent-color)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[color:var(--color-text-muted)]">{detail}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
}

function SecondaryProject({ project }: { project: Project }) {
  return (
    <article className="container-page py-10">
      <div className="grid gap-6 border-t border-[color:var(--color-border)] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="mono-label">{project.status}</p>
          <h3 className="font-display mt-3 font-bold" style={{ fontSize: 'var(--text-xl)' }}>
            {project.name}
          </h3>
          <p
            className="mt-3 text-[color:var(--color-text-muted)]"
            style={{ fontSize: 'var(--text-sm)', maxWidth: '40ch' }}
          >
            {project.description}
          </p>
          <p
            className="mt-5 font-mono text-[color:var(--color-text-faint)]"
            style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.04em' }}
          >
            {project.tech.join('  ·  ')}
          </p>
          <ProjectLinks project={project} />
        </div>

        {project.details && project.details.length > 0 && (
          <ul className="space-y-3 self-center" style={{ fontSize: 'var(--text-sm)' }}>
            {project.details.map((detail) => (
              <li key={detail} className="flex gap-4 text-[color:var(--color-text-muted)]">
                <span
                  className="mt-[0.7em] h-px w-6 shrink-0"
                  style={{ background: 'var(--accent-color)' }}
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-rule">
      <div className="container-page section" style={{ paddingBottom: 'clamp(2rem, 5vw, 3.5rem)' }}>
        <SectionHeading
          label="03 — Arbeit"
          title="Projekte"
          text="Eine Auswahl an Dingen, die ich gebaut habe oder gerade baue."
        />
      </div>

      <div>
        {featured.map((project, i) => (
          <Reveal key={project.name} delay={i * 70}>
            <FeaturedProject project={project} index={i} />
          </Reveal>
        ))}
      </div>

      {rest.map((project, i) => (
        <Reveal key={project.name} delay={i * 60}>
          <SecondaryProject project={project} />
        </Reveal>
      ))}
    </section>
  );
}
