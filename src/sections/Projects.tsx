import { projects, type Project } from '../data/projects';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ExternalIcon, GitHubIcon } from '../components/Icons';

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.demo) return null;

  return (
    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[color:var(--accent-color)]"
          style={{ fontSize: 'var(--text-sm)' }}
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
    <article className={`band ${index % 2 === 0 ? 'band-alt' : ''}`}>
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[8rem_minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-20">
        <p
          className="display text-[color:var(--accent-color)]"
          style={{ fontSize: 'clamp(3.75rem, 9vw, 6rem)' }}
          aria-hidden="true"
        >
          {number}
        </p>

        <div>
          <p className="mono-label">{project.status}</p>
          <h3
            className="font-display mt-4 font-bold"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            {project.name}
          </h3>
          <p
            className="mt-5 text-[color:var(--color-text-muted)]"
            style={{ maxWidth: '36ch', lineHeight: 1.7 }}
          >
            {project.description}
          </p>
          <p
            className="mt-6 font-mono text-[color:var(--color-text-faint)]"
            style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.05em' }}
          >
            {project.tech.join('  ·  ')}
          </p>
          <ProjectLinks project={project} />
        </div>

        {project.details && (
          <ol>
            {project.details.map((detail, i) => (
              <li
                key={detail}
                className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-[color:var(--color-border)] py-4 first:border-0 first:pt-0"
                style={{ fontSize: 'var(--text-sm)' }}
              >
                <span className="mono-label" style={{ color: 'var(--accent-color)' }}>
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
    <article className="container-page py-12">
      <div className="grid gap-8 border-t border-[color:var(--color-border)] pt-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mono-label">{project.status}</p>
          <h3 className="font-display mt-3 font-bold" style={{ fontSize: 'var(--text-xl)' }}>
            {project.name}
          </h3>
          <p className="mt-4 text-[color:var(--color-text-muted)]" style={{ maxWidth: '40ch' }}>
            {project.description}
          </p>
          <p
            className="mt-5 font-mono text-[color:var(--color-text-faint)]"
            style={{ fontSize: 'var(--text-xs)' }}
          >
            {project.tech.join('  ·  ')}
          </p>
        </div>
        {project.details && (
          <ul className="space-y-4 self-center" style={{ fontSize: 'var(--text-sm)' }}>
            {project.details.map((detail) => (
              <li key={detail} className="flex gap-4 text-[color:var(--color-text-muted)]">
                <span className="mt-2 h-px w-8 shrink-0 bg-[color:var(--accent-color)]" aria-hidden="true" />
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
    <section id="projects">
      <div className="container-page section band" style={{ paddingBottom: 'clamp(2rem, 4vw, 3rem)' }}>
        <SectionHeading
          label="03 — Arbeit"
          title="Projekte"
          text="Eine Auswahl an Dingen, die ich gebaut habe oder gerade baue."
        />
      </div>

      {featured.map((project, i) => (
        <Reveal key={project.name} delay={i * 60}>
          <FeaturedProject project={project} index={i} />
        </Reveal>
      ))}

      {rest.map((project, i) => (
        <Reveal key={project.name} delay={i * 50}>
          <SecondaryProject project={project} />
        </Reveal>
      ))}
    </section>
  );
}
