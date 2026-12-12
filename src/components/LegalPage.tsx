import type { ReactNode } from 'react';
import { Layout } from './Layout';
import { Breadcrumbs } from './Breadcrumbs';
import type { PageKey } from '../config/site.config';

export function LegalPage({
  pageKey,
  breadcrumb,
  heading,
  intro,
  children,
}: {
  pageKey: PageKey;
  breadcrumb: string;
  heading: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <Layout pageKey={pageKey}>
      <article className="container-page" style={{ paddingTop: '8.5rem', paddingBottom: '5rem' }}>
        <div style={{ maxWidth: '44rem' }}>
          <Breadcrumbs pageKey={pageKey} current={breadcrumb} />
          <h1 className="font-display mt-2" style={{ fontSize: 'var(--text-xl)' }}>
            {heading}
          </h1>
          {intro && (
            <p className="mt-5 text-[color:var(--color-text-muted)]" style={{ maxWidth: '58ch' }}>
              {intro}
            </p>
          )}
          <div className="legal-body mt-12">{children}</div>
        </div>
      </article>
    </Layout>
  );
}
