import type { HospitalTrend, UrgenceSnapshot } from "@quebec-urgences/shared";
import { occupationLevel } from "@quebec-urgences/shared";
import Link from "next/link";
import { formatHospitalName } from "../lib/formatHospitalName";
import { LEVEL_STYLE, formatDistance, formatRate } from "../lib/levels";
import { specialtyOf } from "../lib/specialty";
import { TrendBadge } from "./TrendBadge";

interface Props {
  snapshot: UrgenceSnapshot;
  /** km from the user; omitted when unknown or too approximate to show. */
  distance?: number;
  trend?: HospitalTrend;
  /** Hide the region when the whole list is already one region. */
  showRegion?: boolean;
}

const STRIPE = {
  normal: "border-l-ok-fill",
  high: "border-l-warn-fill",
  critical: "border-l-crit-fill",
  unknown: "border-l-line",
} as const;

/**
 * One hospital as a compact row: name and context on the left, the rate and
 * its level on the right. Sized so about eight fit on a phone screen.
 */
export function HospitalCard({ snapshot: s, distance, trend, showRegion = true }: Props) {
  // A hospital that stopped reporting is shown as unknown, whatever its last rate was.
  const level = s.is_stale ? "unknown" : occupationLevel(s.taux_occupation);
  const style = LEVEL_STYLE[level];
  const label = s.is_stale ? "Données périmées" : style.label;

  const stretchers =
    s.nb_patients_civieres != null && s.nb_civieres != null
      ? `${s.nb_patients_civieres}\u00a0patients / ${s.nb_civieres}\u00a0civières`
      : null;
  const over24 = s.nb_patients_civieres_24h ? `${s.nb_patients_civieres_24h}\u00a0depuis\u00a0+24\u00a0h` : null;

  const specialty = specialtyOf(s.nom_installation);
  const where = [showRegion ? s.region : null, distance != null ? formatDistance(distance) : null]
    .filter(Boolean)
    .join(" · ");

  const updatedAt = s.is_stale
    ? new Date(s.timestamp).toLocaleString("fr-CA", {
        timeZone: "America/Toronto",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <Link
      href={`/hopital/${encodeURIComponent(s.nom_installation)}`}
      className={`flex items-center gap-3 rounded-xl border border-line border-l-4 ${STRIPE[level]} bg-card px-3.5 py-2.5 hover:bg-hover transition-colors`}
    >
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-snug line-clamp-2">
          {formatHospitalName(s.nom_installation)}
          {specialty && (
            <span className="ml-1.5 inline-block align-[1px] rounded bg-subtle px-1.5 py-px text-[11px] font-medium text-muted ring-1 ring-inset ring-line">
              {specialty}
            </span>
          )}
        </p>
        {where && <p className="mt-0.5 text-sm text-muted tabular-nums">{where}</p>}
        {(stretchers || over24 || updatedAt) && (
          <p className="mt-0.5 text-xs text-faint tabular-nums">
            {updatedAt ? `Dernier relevé : ${updatedAt}` : [stretchers, over24].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>

      <div className="shrink-0 flex flex-col items-end gap-0.5 text-right">
        <span className={`text-2xl font-bold leading-none tabular-nums ${style.text}`}>
          {level === "unknown" ? "—" : formatRate(s.taux_occupation)}
        </span>
        <span className={`text-xs font-medium ${style.text}`}>{label}</span>
        {level !== "unknown" && <TrendBadge trend={trend} />}
      </div>
    </Link>
  );
}
