import type { ReactNode } from 'react';

type ChartCardProps = {
  title: string;
  description?: string;
  loading?: boolean;
  error?: string | null;
  /** Pass your Recharts component here. Without children, a placeholder shows. */
  children?: ReactNode;
};

export function ChartCard({
  title,
  description,
  loading = false,
  error = null,
  children,
}: ChartCardProps) {
  return (
    <section className="panel" aria-busy={loading}>
      <header className="panel__head">
        <h2 className="panel__title">{title}</h2>
        {description && <p className="panel__desc">{description}</p>}
      </header>

      <div className="panel__body">
        {loading ? (
          <div className="skeleton panel__skeleton" aria-label="Loading" />
        ) : error ? (
          <p className="panel__error" role="alert">
            {error}
          </p>
        ) : children ? (
          children
        ) : (
          <div className="placeholder">
            <p>Chart goes here.</p>
            <p className="placeholder__sub">Fetch the data, then render a Recharts chart.</p>
          </div>
        )}
      </div>
    </section>
  );
}
