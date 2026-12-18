import Link from "next/link";
import type { RegionSummary } from "@quebec-urgences/shared";
import { occupationLevel } from "@quebec-urgences/shared";
import { LEVEL_STYLE, formatRate } from "@/lib/levels";

interface Props {
  regions: RegionSummary[];
  /** Region currently used to filter the list, highlighted here. */
  selected?: string;
}

/**
 * Province overview, one row per region; each row filters the list above.
 * Leads with the number of saturated installations, because a regional
 * average can look calm while several of its hospitals are over capacity.
 */
export function RegionList({ regions, selected }: Props) {
  return (
    <section aria-labelledby="regions-titre" className="space-y-3">
      <h2 id="regions-titre" className="font-semibold">Portrait par région</h2>
      <ul className="grid gap-x-6 rounded-xl border border-line bg-card px-2 md:grid-cols-2">
        {regions.map((r) => {
          const level = occupationLevel(r.avg_taux_occupation);
          const missing = r.hospital_count - r.reporting_count;
          const isSelected = r.region === selected;
          return (
            <li key={r.region} className="border-b border-line last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
              <Link
                href={isSelected ? "/#urgences" : `/?region=${encodeURIComponent(r.region)}#urgences`}
                aria-current={isSelected ? "true" : undefined}
                className={`flex items-center gap-3 rounded-lg px-2 py-2.5 min-h-12 hover:bg-hover transition-colors ${
                  isSelected ? "bg-accent/8" : ""
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className={`block leading-snug ${isSelected ? "font-semibold" : ""}`}>{r.region}</span>
                  <span className="block text-xs text-faint tabular-nums">
                    {r.reporting_count === 0 ? (
                      `${r.hospital_count} installations, aucune donnée récente`
                    ) : r.hospitals_over_100 > 0 ? (
                      <span className="font-medium text-crit">
                        {r.hospitals_over_100} saturée{r.hospitals_over_100 > 1 ? "s" : ""}
                      </span>
                    ) : (
                      "Aucune saturée"
                    )}
                    {r.reporting_count > 0 && ` sur ${r.hospital_count}`}
                    {r.reporting_count > 0 && missing > 0 && ` · ${missing} sans données`}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className={`block font-semibold tabular-nums ${LEVEL_STYLE[level].text}`}>
                    {formatRate(r.avg_taux_occupation)}
                  </span>
                  <span className="block text-[11px] text-faint">moyenne</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
