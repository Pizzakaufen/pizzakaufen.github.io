import { site } from '../data/site';
import { identity } from '../config/site.config';
import { ArrowIcon } from '../components/Icons';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <div className="hero-plane absolute inset-0" aria-hidden="true" />
      <div className="hero-grain animate-wash pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="container-page relative flex min-h-[100svh] flex-col justify-end"
        style={{
          paddingTop: 'calc(var(--nav-height) + 2rem)',
          paddingBottom: 'clamp(3.5rem, 10vh, 6rem)',
        }}
      >
        <div className="max-w-5xl">
          <p className="mono-label animate-rise">{site.location}</p>

          <h1
            className="display animate-rise mt-5 text-[color:var(--color-text)]"
            style={{ fontSize: 'var(--text-brand)', animationDelay: '90ms' }}
          >
            {identity.fullName}
          </h1>

          <div
            className="hero-rail animate-rail mt-7 w-full max-w-md"
            aria-hidden="true"
          />

          <p
            className="animate-rise mt-7 max-w-[34ch] font-medium"
            style={{ fontSize: 'var(--text-lg)', animationDelay: '180ms' }}
          >
            {identity.roleLong}
          </p>

          <p
            className="animate-rise mt-4 max-w-[42ch] text-[color:var(--color-text-muted)]"
            style={{ animationDelay: '260ms' }}
          >
            {site.intro}
          </p>

          <div
            className="animate-rise mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: '340ms' }}
          >
            <a href="#projects" className="btn btn-primary">
              Projekte ansehen
              <ArrowIcon width={16} height={16} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Kontakt
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
