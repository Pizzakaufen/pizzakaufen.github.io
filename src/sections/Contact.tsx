import { site } from '../data/site';
import { DiscordIcon, GitHubIcon, MailIcon, TikTokIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { SVGProps } from 'react';

type Channel = {
  label: string;
  value: string;
  href?: string;
  hint?: string;
  Icon: (p: SVGProps<SVGSVGElement>) => JSX.Element;
  external?: boolean;
};

const channels: Channel[] = [
  {
    label: 'GitHub',
    value: site.handles.github,
    href: site.links.github,
    Icon: GitHubIcon,
    external: true,
  },
  {
    label: 'E-Mail',
    value: site.handles.email,
    href: site.links.email,
    Icon: MailIcon,
  },
  {
    label: 'Discord',
    value: site.handles.discord,
    hint: 'Benutzername',
    Icon: DiscordIcon,
  },
  {
    label: 'TikTok',
    value: site.handles.tiktok,
    href: site.links.tiktok,
    Icon: TikTokIcon,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section band">
      <div className="container-page">
        <SectionHeading
          label="05 — Kontakt"
          title="Kontakt"
          text="Du möchtest mich kontaktieren oder mehr über meine Projekte erfahren?"
        />

        <ul className="mt-14">
          {channels.map(({ label, value, href, hint, Icon, external }, i) => {
            const row = (
              <>
                <span className="flex items-center gap-3">
                  <span style={{ color: 'var(--accent-color)' }}>
                    <Icon width={18} height={18} />
                  </span>
                  <span className="font-display font-semibold">{label}</span>
                </span>
                <span
                  className="font-mono text-[color:var(--color-text-muted)]"
                  style={{ fontSize: 'var(--text-xs)' }}
                >
                  {value}
                  {hint ? (
                    <span className="text-[color:var(--color-text-faint)]"> · {hint}</span>
                  ) : null}
                </span>
              </>
            );

            return (
              <Reveal key={label} delay={i * 45} as="li">
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer me' } : {})}
                    className="index-row transition-colors hover:text-[color:var(--accent-color)] md:!grid-cols-[12rem_1fr]"
                  >
                    {row}
                  </a>
                ) : (
                  <div className="index-row md:!grid-cols-[12rem_1fr]">{row}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
