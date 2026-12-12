import type { Project } from '../data/projects';
import { ExternalIcon, GitHubIcon } from './Icons';

/**
 * Kompakte Projektzeile — Fallback für isolierte Nutzung.
 * Die Startseiten-Sektion nutzt das Editorial-Layout in `sections/Projects.tsx`.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { name, description, tech, status, github, demo } = project;

  return (
    <article className="border-t border-[color:var(--color-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display font-bold" style={{ fontSize: 'var(--text-lg)' }}>
          {name}
        </h3>
        <p className="mono-label">{status}</p>
      </div>
      <p
        className="mt-3 text-[color:var(--color-text-muted)]"
        style={{ fontSize: 'var(--text-sm)', maxWidth: '48ch' }}
      >
        {description}
      </p>
      <p
        className="mt-4 font-mono text-[color:var(--color-text-faint)]"
        style={{ fontSize: 'var(--text-xs)' }}
      >
        {tech.join(' · ')}
      </p>
      {(github || demo) && (
        <div className="mt-4 flex flex-wrap gap-4" style={{ fontSize: 'var(--text-sm)' }}>
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[color:var(--accent-color)]"
            >
              <GitHubIcon width={16} height={16} />
              GitHub
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[color:var(--accent-color)]"
            >
              <ExternalIcon width={16} height={16} />
              Demo
            </a>
          )}
        </div>
      )}
    </article>
  );
}
