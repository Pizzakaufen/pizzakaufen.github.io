import type { Project } from '../data/projects';
import { ExternalIcon, GitHubIcon } from './Icons';

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { name, description, details, tech, status, github, demo } = project;
  const interactive = Boolean(github || demo);
  const number = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden ${
        interactive ? 'card-interactive' : ''
      }`}
      style={{
        borderRadius: 'var(--radius-lg)',
        background:
          'linear-gradient(165deg, var(--color-surface-2) 0%, var(--color-surface) 48%, transparent 100%)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{ background: 'var(--accent-color)' }}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col p-6 pl-7 sm:p-8 sm:pl-9">
        <div className="flex items-start justify-between gap-4">
          <p className="mono-label" style={{ color: 'var(--accent-color)' }}>
            {number}
          </p>
          <p className="mono-label text-right">{status}</p>
        </div>

        <h3
          className="font-display mt-4 font-bold tracking-tight"
          style={{ fontSize: 'var(--text-xl)' }}
        >
          {name}
        </h3>

        <p
          className="mt-3 text-[color:var(--color-text-muted)]"
          style={{ fontSize: 'var(--text-sm)', maxWidth: '42ch', lineHeight: 1.65 }}
        >
          {description}
        </p>

        {details && details.length > 0 && (
          <ul
            className="mt-6 space-y-2.5 text-[color:var(--color-text-muted)]"
            style={{ fontSize: 'var(--text-sm)' }}
          >
            {details.map((detail) => (
              <li key={detail} className="flex gap-3">
                <span
                  className="mt-[0.65em] h-px w-3 shrink-0"
                  style={{ background: 'var(--accent-color)' }}
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-7">
          <ul className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <li key={t}>
                <span className="badge">{t}</span>
              </li>
            ))}
          </ul>

          {interactive && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                  aria-label={`${name} auf GitHub ansehen`}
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
                  className="btn btn-ghost"
                  aria-label={`Demo von ${name} öffnen`}
                >
                  <ExternalIcon width={16} height={16} />
                  Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
