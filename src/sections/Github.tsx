import { site } from '../data/site';
import { GitHubIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function Github() {
  return (
    <section id="github" className="section section-rule" style={{ paddingBlock: 'clamp(3.5rem, 8vw, 5.5rem)' }}>
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono-label">04 — Open Source</p>
              <h2 className="mt-3" style={{ fontSize: 'var(--text-xl)' }}>
                GitHub
              </h2>
              <p
                className="mt-4 text-[color:var(--color-text-muted)]"
                style={{ maxWidth: '42ch' }}
              >
                Auf GitHub veröffentliche ich Projekte, Scripts und andere Entwicklungen.
              </p>
              <p className="mono-label mt-5">github.com/{site.handles.github}</p>
            </div>

            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer me"
              className="btn btn-primary self-start"
            >
              <GitHubIcon width={17} height={17} />
              GitHub öffnen
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
