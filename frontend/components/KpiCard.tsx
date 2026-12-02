type Tone = 'teal' | 'green' | 'amber' | 'slate';

type KpiCardProps = {
  label: string;
  /** Leave undefined until the API data arrives: the card shows a dash. */
  value?: string | number;
  hint?: string;
  loading?: boolean;
  error?: string | null;
  tone?: Tone;
};

export function KpiCard({
  label,
  value,
  hint,
  loading = false,
  error = null,
  tone = 'teal',
}: KpiCardProps) {
  return (
    <section className={`kpi kpi--${tone}`} aria-busy={loading}>
      <h3 className="kpi__label">{label}</h3>

      {loading ? (
        <div className="skeleton kpi__skeleton" aria-label="Loading" />
      ) : error ? (
        <p className="kpi__error" role="alert">
          {error}
        </p>
      ) : (
        <p className="kpi__value">{value ?? '—'}</p>
      )}

      {hint && !error && <p className="kpi__hint">{hint}</p>}
    </section>
  );
}
