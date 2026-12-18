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
  ok: {
    label: "Données récentes",
    pill: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  partial: {
    label: "Données partielles",
    pill: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
  },
  stale: {
    label: "Données périmées",
    pill: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
  },
  empty: {
    label: "Aucune donnée",
    pill: "bg-surface-subtle text-slate-400 border-surface-border",
    dot: "bg-slate-500",
  },
} as const;

export function StatusBadge({ freshness, lastCheck }: Props) {
  const style = STYLES[freshness.status];

  return (
    <div className="text-right shrink-0">
      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${style.pill}`}>
        <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle ${style.dot}`} />
        {style.label}
      </span>
      {freshness.newest && (
        <p className="text-xs text-slate-400 mt-1">Données du : {formatTime(freshness.newest)}</p>
      )}
      {freshness.status === "partial" && (
        <p className="text-xs text-amber-400/90 mt-0.5">
          {freshness.reporting} / {freshness.total} installations à jour
        </p>
      )}
      {lastCheck && freshness.status !== "ok" && (
        <p className="text-xs text-slate-500 mt-0.5">Dernière vérification : {formatTime(lastCheck)}</p>
      )}
    </div>
  );
}
