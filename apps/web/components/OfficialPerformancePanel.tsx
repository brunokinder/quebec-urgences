const OFFICIAL_DASHBOARD_URL =
  "https://app.powerbi.com/view?r=eyJrIjoiOGIyZWI4NGQtN2FjZC00OGFjLTgwMWYtZmM3N2M3ZjYyNjU2IiwidCI6IjA2ZTFmZTI4LTVmOGItNDA3NS1iZjZjLWFlMjRiZTFhNzk5MiJ9";

const indicators = [
  {
    title: "Priorités 1 à 3",
    description: "délai moyen entre le triage et la première prise en charge par un médecin ou un professionnel.",
  },
  {
    title: "Priorités 4 et 5",
    description: "délai moyen après le triage pour les situations moins urgentes.",
  },
  {
    title: "Avant un lit à l'étage",
    description: "durée moyenne passée à l'urgence avant l'obtention d'un lit d'hospitalisation.",
  },
];

/** Contextual indicators published separately by Santé Québec (daily/weekly, not live). */
export function OfficialPerformancePanel() {
  return (
    <section aria-labelledby="delais-titre" className="rounded-xl border border-line bg-card p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 id="delais-titre" className="font-semibold">Délais officiels après le triage</h2>
          <p className="mt-0.5 text-sm text-muted">
            Publiés par Santé Québec, avec au moins une journée de décalage.
          </p>
        </div>
        <a
          href={OFFICIAL_DASHBOARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center min-h-11 rounded-lg border border-field px-4 text-sm font-medium text-link hover:bg-subtle transition-colors"
        >
          Voir les délais officiels ↗
        </a>
      </div>

      <details className="group text-sm">
        <summary className="inline-flex items-center gap-1 min-h-11 cursor-pointer text-muted hover:text-fg">
          <span className="transition-transform group-open:rotate-90" aria-hidden="true">›</span>
          Que mesurent ces délais ?
        </summary>
        <ul className="mt-1 space-y-2 text-muted">
          {indicators.map((i) => (
            <li key={i.title}>
              <strong className="text-fg">{i.title}</strong> : {i.description}
            </li>
          ))}
          <li className="text-faint">
            Ces moyennes dépendent de la priorité de triage; elles ne prédisent pas l&apos;attente d&apos;une
            personne donnée.
          </li>
        </ul>
      </details>
    </section>
  );
}
