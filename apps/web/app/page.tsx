import { getLatestSnapshots, getRegionSummaries, getLastIngestion, getHospitalTrends } from "@/lib/queries";
import { dataFreshness, hasCurrentRate, occupationLevel } from "@quebec-urgences/shared";
import { HospitalCards } from "@/components/HospitalCards";
import { RegionList } from "@/components/RegionList";
import { StatusBadge } from "@/components/StatusBadge";
import { OfficialPerformancePanel } from "@/components/OfficialPerformancePanel";
import { LEVEL_STYLE, formatRate } from "@/lib/levels";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ region?: string | string[] }>;
}

export default async function HomePage({ searchParams }: Props) {
  const [snapshots, lastIngestion, trends, params] = await Promise.all([
    getLatestSnapshots(),
    getLastIngestion(),
    getHospitalTrends(),
    searchParams,
  ]);
  const regions = await getRegionSummaries(snapshots);

  const requested = typeof params.region === "string" ? params.region : undefined;
  const region = regions.some((r) => r.region === requested) ? requested : undefined;

  const current = snapshots.filter(hasCurrentRate);
  const criticalCount = current.filter((s) => occupationLevel(s.taux_occupation) === "critical").length;
  const highCount = current.filter((s) => occupationLevel(s.taux_occupation) === "high").length;
  // Province-wide: all occupied stretchers over all functional ones.
  const counted = current.filter((s) => s.nb_civieres && s.nb_patients_civieres != null);
  const totalStretchers = counted.reduce((n, s) => n + (s.nb_civieres as number), 0);
  const provinceRate = totalStretchers
    ? (counted.reduce((n, s) => n + (s.nb_patients_civieres as number), 0) / totalStretchers) * 100
    : null;

  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Les urgences en ce moment</h1>
          <StatusBadge freshness={dataFreshness(snapshots)} lastCheck={lastIngestion?.fetched_at ?? null} />
        </div>

        {current.length > 0 && (
          <ul className="flex flex-wrap gap-2 text-sm" aria-label="Portrait du Québec">
            {provinceRate != null && (
              <li className="rounded-lg bg-card border border-line px-3 py-1.5">
                Québec{" "}
                <strong className={`tabular-nums ${LEVEL_STYLE[occupationLevel(provinceRate)].text}`}>{formatRate(provinceRate)}</strong>
              </li>
            )}
            <li className="rounded-lg bg-card border border-line px-3 py-1.5">
              <strong className="tabular-nums text-crit">{criticalCount}</strong> saturées
              <span className="hidden sm:inline text-faint"> (≥ 100 %)</span>
            </li>
            <li className="rounded-lg bg-card border border-line px-3 py-1.5">
              <strong className="tabular-nums text-warn">{highCount}</strong> achalandées
              <span className="hidden sm:inline text-faint"> (80–99 %)</span>
            </li>
          </ul>
        )}
      </div>

      <HospitalCards key={region ?? "all"} snapshots={snapshots} trends={trends} region={region} regions={regions.map((r) => r.region)} />

      <RegionList regions={regions} selected={region} />

      <OfficialPerformancePanel />
    </div>
  );
}
