-- Migration 003: Schedule hourly ingestion via pg_cron + pg_net
--
-- Replaces the GitHub Actions schedule (which was drifting by hours under
-- GitHub's global scheduler load) with a cron job running inside Supabase's
-- own Postgres instance, calling the ingest-urgences Edge Function.
--
-- The cron job authenticates with a dedicated shared secret (CRON_SECRET), not
-- a Supabase API key: no database-wide key is stored in Vault or sent over HTTP.
--
-- Prerequisites (run manually, in this order, before this file):
--   1. Generate a random secret, e.g. `openssl rand -hex 32`.
--   2. Set the Edge Function secret CRON_SECRET (Edge Functions → Secrets) to the
--      random secret from step 1. The function writes with the secret API key
--      Supabase provides itself (SUPABASE_SECRET_KEYS); nothing to set for that.
--   3. Deploy the Edge Function with JWT verification off:
--        supabase functions deploy ingest-urgences --no-verify-jwt
--      (or, in the dashboard, turn "Verify JWT" off in the function's settings)
--   4. Store the same random secret in Vault:
--        select vault.create_secret('<the-random-secret>', 'ingest_cron_secret');
--   5. Replace <PROJECT_REF> below with your actual project ref.

create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.schedule(
  'ingest-urgences-hourly',
  '5 * * * *',
  $$
  select net.http_post(
    url := 'https://<PROJECT_REF>.supabase.co/functions/v1/ingest-urgences',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (
        select decrypted_secret
        from vault.decrypted_secrets
        where name = 'ingest_cron_secret'
      )
    ),
    body := '{}'::jsonb
  ) as request_id;
  $$
);
