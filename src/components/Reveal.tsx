import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  /** Verzögerung in ms — für gestaffelte Listen */
  delay?: number;
  className?: string;
  as?: ElementType;
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motion === 'reduced'
  );
}

function isInRevealRange(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // etwas großzügiger als der Observer, damit bereits sichtbare Blöcke sofort erscheinen
  return rect.top < vh * 0.95 && rect.bottom > 0;
}

/**
 * Sehr leichte Scroll-Animation über IntersectionObserver.
 * Keine externe Animations-Bibliothek, ~1 KB.
 * Startet sichtbar, wenn Motion reduziert ist, der Observer fehlt oder
 * das Element bereits im Viewport liegt — verhindert „leere“ Bereiche.
 */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;

    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion() || isInRevealRange(el)) {
      setVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setVisible(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    observer.observe(el);

    // Sicherheitsnetz: falls der Observer nie feuert (Layout/Print/Headless),
    // Inhalt trotzdem freigeben, statt unsichtbar zu bleiben.
    const fallback = window.setTimeout(() => {
      if (!done && isInRevealRange(el)) show();
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [visible]);

  const Component = Tag as ElementType;

  return (
    <Component
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
