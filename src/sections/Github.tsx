import { site } from '../data/site';
import { GitHubIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function Github() {
  return (
    <section id="github" className="band band-alt">
      <div className="container-page flex flex-col gap-8 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
        <Reveal>
          <div>
            <p className="eyebrow">04 — Open Source</p>
            <h2 className="mt-5" style={{ fontSize: 'var(--text-xl)' }}>
              GitHub
            </h2>
            <p className="mt-4 max-w-[40ch] text-[color:var(--color-text-muted)]">
              Auf GitHub veröffentliche ich Projekte, Scripts und andere Entwicklungen.
            </p>
            <p className="mono-label mt-6">github.com/{site.handles.github}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer me"
            className="btn btn-primary self-start"
          >
            <GitHubIcon width={17} height={17} />
            GitHub öffnen
          </a>
        </Reveal>
      </div>
    </section>
  );
}
