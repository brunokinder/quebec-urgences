import type { HospitalTrend } from "@quebec-urgences/shared";
import { TREND_WINDOW_HOURS } from "@quebec-urgences/shared";
import { summarizeTrend } from "@/lib/trends";

interface Props {
  trend: HospitalTrend | undefined;
  /** "compact" for list rows, "full" adds a sentence for the hospital page. */
  variant?: "compact" | "full";
}

/**
 * Shows whether occupation is rising or falling vs TREND_WINDOW_HOURS ago.
 * Rising is shown in red (getting worse), falling in teal.
 */
export function TrendBadge({ trend, variant = "compact" }: Props) {
  const t = summarizeTrend(trend);
  if (!t) return null;

  // U+FE0E keeps the arrows as text: some systems draw ↗/↘ as emoji tiles.
  const arrow = (t.direction === "up" ? "↗" : t.direction === "down" ? "↘" : "→") + "\uFE0E";
  const color = t.direction === "up" ? "text-crit" : t.direction === "down" ? "text-ok" : "text-faint";
  const pts = `${t.delta > 0 ? "+" : ""}${t.delta} pts`;
  const label = t.direction === "up" ? "En hausse" : t.direction === "down" ? "En baisse" : "Stable";
  const srText = `${label} : ${pts} en ${TREND_WINDOW_HOURS} heures`;

  if (variant === "full") {
    return (
      <p className={`text-sm ${color}`}>
        <span aria-hidden="true">{arrow} </span>
        {label} : {pts} depuis {TREND_WINDOW_HOURS}&nbsp;h
      </p>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 text-xs tabular-nums whitespace-nowrap ${color}`} title={srText}>
      <span aria-hidden="true">
        {arrow} {t.direction === "stable" ? "stable" : `${pts} / ${TREND_WINDOW_HOURS} h`}
      </span>
      <span className="sr-only">{srText}</span>
    </span>
  );
}
