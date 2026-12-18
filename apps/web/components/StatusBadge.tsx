import type { DataFreshness } from "@quebec-urgences/shared";

interface Props {
  /** Freshness of the hospital reports themselves (see dataFreshness). */
  freshness: DataFreshness;
  /** When ingestion last ran successfully, even if it stored nothing new. */
  lastCheck: string | null;
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString("fr-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    day: "numeric",
    month: "short",
  });
}

const STYLES = {
  ok: { label: "Données à jour", pill: "bg-ok-fill/12 text-ok", dot: "bg-ok-fill" },
  partial: { label: "Données partielles", pill: "bg-warn-fill/12 text-warn", dot: "bg-warn-fill" },
  stale: { label: "Données périmées", pill: "bg-warn-fill/12 text-warn", dot: "bg-warn-fill" },
  empty: { label: "Aucune donnée", pill: "bg-subtle text-faint", dot: "bg-faint" },
} as const;

export function StatusBadge({ freshness, lastCheck }: Props) {
  const style = STYLES[freshness.status];

  return (
    <div className="text-sm sm:text-right">
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:justify-end">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${style.pill}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
          {style.label}
        </span>
        {freshness.newest && (
          <span className="text-xs text-muted tabular-nums">relevé du {formatTime(freshness.newest)}</span>
        )}
      </p>
      {freshness.status === "partial" && (
        <p className="mt-1 text-xs text-warn">
          {freshness.reporting} / {freshness.total} installations à jour
        </p>
      )}
      {lastCheck && freshness.status !== "ok" && (
        <p className="mt-0.5 text-xs text-faint">Dernière vérification : {formatTime(lastCheck)}</p>
      )}
    </div>
  );
}
