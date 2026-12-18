/**
 * supabase/functions/ingest-urgences/index.ts
 *
 * Hourly ingestion, triggered by pg_cron (see
 * supabase/migrations/003_ingest_cron.sql). All fetch/parse/upsert logic
 * lives in ../_shared/urgences.ts, shared with scripts/ingest.ts.
 *
 * Deploy with JWT verification OFF (--no-verify-jwt): callers are
 * authenticated here instead, with a shared secret rather than a Supabase key.
 *
 * Function secrets (Edge Functions → Secrets):
 *   CRON_SECRET           random string you set; pg_cron sends it as
 *                         "Authorization: Bearer <CRON_SECRET>"
 *   SUPABASE_SECRET_KEYS  provided by Supabase; the function writes with its
 *                         "default" secret key (sb_secret_…)
 */

import { createClient } from "npm:@supabase/supabase-js@2";
import { parse } from "npm:csv-parse@5/sync";
import { CSV_PARSE_OPTIONS, runIngest, type RawRecord } from "../_shared/urgences.ts";

const CRON_SECRET = Deno.env.get("CRON_SECRET");
const DB_SECRET_KEY = readSecretKey(Deno.env.get("SUPABASE_SECRET_KEYS"));

/**
 * SUPABASE_SECRET_KEYS is a JSON object of named secret keys, e.g.
 * {"default":"sb_secret_…"}. Takes "default", else the first key; also accepts
 * a bare sb_secret_ value.
 */
function readSecretKey(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  if (raw.startsWith("sb_secret_")) return raw;
  try {
    const keys = JSON.parse(raw) as Record<string, string>;
    return keys.default ?? Object.values(keys)[0];
  } catch {
    console.error("SUPABASE_SECRET_KEYS is neither JSON nor an sb_secret_ key.");
    return undefined;
  }
}

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const encoder = new TextEncoder();

/** Compares SHA-256 digests so the comparison takes the same time whatever the input. */
async function matchesSecret(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(given)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

const parseCsv = (raw: string) => parse(raw, CSV_PARSE_OPTIONS) as RawRecord[];

Deno.serve(async (req) => {
  // Fail closed: without both secrets configured, refuse every call.
  if (!CRON_SECRET || !DB_SECRET_KEY) {
    console.error("CRON_SECRET must be set, and SUPABASE_SECRET_KEYS must hold a secret key.");
    return json({ success: false, error: "Function is not configured" }, 500);
  }

  const auth = req.headers.get("Authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice("Bearer ".length) : "";
  if (!(await matchesSecret(token, CRON_SECRET))) {
    return json({ success: false, error: "Unauthorized" }, 401);
  }

  try {
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, DB_SECRET_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { entry, source } = await runIngest(supabase, parseCsv);
    return json({ ...entry, source }, entry.success ? 200 : 500);
  } catch (err) {
    console.error("Unexpected error:", err);
    return json({ success: false, error: String(err) }, 500);
  }
});
