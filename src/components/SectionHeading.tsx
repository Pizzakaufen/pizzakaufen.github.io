import { Reveal } from './Reveal';

type Props = {
  label: string;
  title: string;
  text?: string;
};

export function SectionHeading({ label, title, text }: Props) {
  return (
    <Reveal className="max-w-3xl">
      <p className="eyebrow">{label}</p>
      <h2 className="mt-5 font-display" style={{ fontSize: 'var(--text-xl)' }}>
        {title}
      </h2>
      {text && (
        <p className="mt-5 text-[color:var(--color-text-muted)]" style={{ maxWidth: '54ch' }}>
          {text}
        </p>
      )}
    </Reveal>
  );
}
