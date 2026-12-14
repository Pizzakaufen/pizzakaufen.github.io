import { site } from '../data/site';
import { identity } from '../config/site.config';
import { ArrowIcon } from '../components/Icons';

export function Hero() {
  return (
    <section id="home" className="hero-stage relative min-h-[100svh] overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="container-page relative flex min-h-[100svh] flex-col justify-end"
        style={{
          paddingTop: 'calc(var(--nav-height) + 3rem)',
          paddingBottom: 'clamp(3.5rem, 11vh, 6.5rem)',
        }}
      >
        <p className="eyebrow animate-rise">{site.location}</p>

        <h1
          className="display animate-rise mt-6 max-w-[12ch] text-[color:var(--color-text)]"
          style={{ fontSize: 'var(--text-brand)', animationDelay: '80ms' }}
        >
          {identity.fullName}
        </h1>

        <div
          className="animate-draw mt-8 h-px w-24 bg-[color:var(--accent-color)]"
          aria-hidden="true"
        />

        <p
          className="animate-rise mt-8 max-w-[28ch] font-medium"
          style={{ fontSize: 'var(--text-lg)', animationDelay: '160ms' }}
        >
          {identity.roleLong}
        </p>

        <p
          className="animate-rise mt-4 max-w-[40ch] text-[color:var(--color-text-muted)]"
          style={{ animationDelay: '220ms' }}
        >
          {site.intro}
        </p>

        <div className="animate-rise mt-10" style={{ animationDelay: '300ms' }}>
          <a href="#projects" className="btn btn-primary">
            Projekte ansehen
            <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
