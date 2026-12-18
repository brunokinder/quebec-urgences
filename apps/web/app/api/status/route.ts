import { NextResponse } from "next/server";
import { dataFreshness } from "@quebec-urgences/shared";
import { getLastIngestion, getLatestSnapshots } from "@/lib/queries";

export const revalidate = 60;

/**
 * Health of the data the site shows, for uptime monitors: 200 only when the
 * hospital reports themselves are current ("ok"); 503 when they are stale,
 * partial or missing. A successful ingestion run that stored nothing new
 * doesn't count as healthy.
 */
export async function GET() {
  const [snapshots, last] = await Promise.all([
    getLatestSnapshots().catch(() => null),
    getLastIngestion(),
  ]);

  if (!snapshots) {
    return NextResponse.json({ status: "unknown", message: "Could not read snapshots." }, { status: 503 });
  }

  const f = dataFreshness(snapshots);
  return NextResponse.json(
    {
      status: f.status,
      newest_data: f.newest,
      data_age_minutes: f.ageMinutes,
      reporting: f.reporting,
      total: f.total,
      last_ingestion: last?.fetched_at ?? null,
      last_inserted: last?.inserted ?? null,
    },
    { status: f.status === "ok" ? 200 : 503 }
  );
}
