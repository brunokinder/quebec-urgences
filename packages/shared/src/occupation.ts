import {
  CRITICAL_OCCUPATION_THRESHOLD,
  DATA_STALE_AFTER_MINUTES,
  HIGH_OCCUPATION_THRESHOLD,
  MIN_REPORTING_SHARE,
  STALE_AFTER_HOURS,
} from "./constants";

export type OccupationLevel = "critical" | "high" | "normal" | "unknown";

/** Classify an occupation rate. A missing rate is "unknown", never "normal". */
export function occupationLevel(rate: number | null | undefined): OccupationLevel {
  if (rate == null || Number.isNaN(rate)) return "unknown";
  if (rate >= CRITICAL_OCCUPATION_THRESHOLD) return "critical";
  if (rate >= HIGH_OCCUPATION_THRESHOLD) return "high";
  return "normal";
}

/**
 * Mark snapshots whose timestamp lags the freshest one by more than
 * STALE_AFTER_HOURS. Measured against the dataset rather than "now" so a
 * pipeline outage (already shown by the status badge) doesn't flag everything.
 */
export function markStale<T extends { timestamp: string }>(rows: T[]): (T & { is_stale: boolean })[] {
  const times = rows.map((r) => new Date(r.timestamp).getTime()).filter((t) => !Number.isNaN(t));
  const newest = times.length ? Math.max(...times) : 0;
  const limitMs = STALE_AFTER_HOURS * 3_600_000;
  return rows.map((r) => {
    const t = new Date(r.timestamp).getTime();
    return { ...r, is_stale: Number.isNaN(t) || newest - t > limitMs };
  });
}

/** True when the snapshot has a usable, current occupation rate. */
export function hasCurrentRate(s: { taux_occupation: number | null; is_stale?: boolean }): boolean {
  return s.taux_occupation != null && !s.is_stale;
}

export type FreshnessStatus = "ok" | "partial" | "stale" | "empty";

export interface DataFreshness {
  status: FreshnessStatus;
  /** Timestamp of the newest hospital report, or null when there is none. */
  newest: string | null;
  /** Minutes between the newest report and `now`, or null. */
  ageMinutes: number | null;
  /** Installations whose latest report is current (not stale). */
  reporting: number;
  total: number;
}

/**
 * How current the site's data is, judged from the reports themselves rather
 * than from when ingestion last ran (a run can succeed and store nothing).
 * Expects rows already passed through markStale.
 */
export function dataFreshness(
  rows: { timestamp: string; is_stale?: boolean }[],
  now: number = Date.now()
): DataFreshness {
  const total = rows.length;
  const reporting = rows.filter((r) => !r.is_stale).length;
  const times = rows.map((r) => new Date(r.timestamp).getTime()).filter((t) => !Number.isNaN(t));
  if (times.length === 0) return { status: "empty", newest: null, ageMinutes: null, reporting: 0, total };

  const newestMs = Math.max(...times);
  const ageMinutes = Math.max(0, Math.round((now - newestMs) / 60_000));
  const status: FreshnessStatus =
    ageMinutes > DATA_STALE_AFTER_MINUTES ? "stale" : reporting < total * MIN_REPORTING_SHARE ? "partial" : "ok";
  return { status, newest: new Date(newestMs).toISOString(), ageMinutes, reporting, total };
}
