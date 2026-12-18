import Link from "next/link";
import { notFound } from "next/navigation";
import { TREND_WINDOW_HOURS, hasCurrentRate, occupationLevel } from "@quebec-urgences/shared";
import { getLatestSnapshots, getHospitalTrend, getHourlyProfile } from "@/lib/queries";
import { TrendChart } from "@/components/TrendChart";
import { TrendBadge } from "@/components/TrendBadge";
import { WeeklyHeatmap } from "@/components/WeeklyHeatmap";
import { formatHospitalName } from "@/lib/formatHospitalName";
import { LEVEL_STYLE, directionsUrl, formatRate } from "@/lib/levels";
import { specialtyOf } from "@/lib/specialty";
import {
  calmestHours,
  indexProfile,
  quebecDowHour,
  trendFromSeries,
  weekdayName,
} from "@/lib/trends";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export default async function HospitalPage({ params }: Props) {
  const { slug } = await params;
  const nomInstallation = decodeURIComponent(slug);

  const [snapshots, trend, profileCells] = await Promise.all([
    getLatestSnapshots(),
    getHospitalTrend(nomInstallation, 7),
    getHourlyProfile(nomInstallation),
  ]);

  const current = snapshots.find((s) => s.nom_installation === nomInstallation);
  if (!current) notFound();

  // "Is it getting better or worse?" — only meaningful with current data.
  const live = hasCurrentRate(current);
  const recentTrend = live ? trendFromSeries(trend, nomInstallation, TREND_WINDOW_HOURS) : undefined;

  // Usual level at this weekday × hour (Quebec time of the latest report).
  const profile = indexProfile(profileCells);
  const now = quebecDowHour(new Date(current.timestamp));
  const usual = profile.get(`${now.dow}-${now.hour}`);
  const usualDelta =
    live && usual ? Math.round((current.taux_occupation as number) - usual.median_taux) : null;
  const calmToday = calmestHours(profile, now.dow);

  const level = current.is_stale ? "unknown" : occupationLevel(current.taux_occupation);
  const style = LEVEL_STYLE[level];
  const name = formatHospitalName(current.nom_installation);
  const hours = (h: number | null) => (h != null ? `${h.toLocaleString("fr-CA", { maximumFractionDigits: 1 })}\u00a0h` : null);

  // Only the figures the feed actually provides right now.
  const metrics = [
    { label: "Patients sur civière", value: current.nb_patients_civieres },
    { label: "Civières fonctionnelles", value: current.nb_civieres },
    { label: "Sur civière depuis +24 h", value: current.nb_patients_civieres_24h },
    { label: "Sur civière depuis +48 h", value: current.nb_patients_civieres_48h },
    { label: "Personnes présentes", value: current.nb_personnes_presentes },
    { label: "En attente de prise en charge", value: current.nb_pec },
    { label: "Séjour moyen, ambulatoire", value: hours(current.dms_ambulatoire) },
    { label: "Séjour moyen, sur civière", value: hours(current.dms_civieres) },
  ].filter((m) => m.value != null);

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div>
        <Link
          href="/#urgences"
          className="-ml-2 inline-flex items-center gap-1 min-h-11 px-2 text-sm text-link hover:underline"
        >
          ← Toutes les urgences
        </Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight leading-tight">{name}</h1>
        <p className="text-muted mt-0.5">
          {current.region}
          {specialtyOf(current.nom_installation) && ` · Urgence spécialisée : ${specialtyOf(current.nom_installation)?.toLowerCase()}`}
        </p>
      </div>

      {/* The answer first: how full it is, which way it's going, how to get there. */}
      <div className="rounded-xl border border-line bg-card p-4 space-y-4">
        {current.is_stale && (
          <p className="rounded-lg bg-warn-fill/10 px-3 py-2 text-sm text-warn">
            Cette installation ne transmet plus de données. Dernier relevé :{" "}
            {new Date(current.timestamp).toLocaleString("fr-CA", {
              timeZone: "America/Toronto",
              dateStyle: "medium",
              timeStyle: "short",
            })}
            .
          </p>
        )}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Taux d&apos;occupation des civières</p>
            <p className={`text-5xl font-bold leading-none tabular-nums mt-1 ${style.text}`}>
              {level === "unknown" ? "—" : formatRate(current.taux_occupation)}
            </p>
          </div>
          <span className={`mb-1 rounded-full px-3 py-1 text-sm font-medium ${style.pill}`}>
            {current.is_stale ? "Données périmées" : style.label}
          </span>
        </div>
        {live && <TrendBadge trend={recentTrend} variant="full" />}
        <a
          href={directionsUrl(name, current.region)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 min-h-12 rounded-lg bg-accent px-4 font-semibold text-white hover:bg-accent-hover transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11l18-8-8 18-2-8-8-2z" />
          </svg>
          Itinéraire
        </a>
      </div>

      {metrics.length > 0 && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-line bg-card px-3 py-2.5">
              <dt className="text-xs text-muted leading-snug">{m.label}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Compared with the usual level at this weekday and hour */}
      {live && usual && usualDelta != null && (
        <div className="rounded-xl border border-line bg-card p-4">
          <h2 className="font-semibold mb-1">Par rapport à d&apos;habitude</h2>
          <p className="text-sm text-muted">
            D&apos;habitude{" "}
            <span className="font-semibold text-fg tabular-nums">{Math.round(usual.median_taux)}&nbsp;%</span> le{" "}
            {weekdayName(now.dow)} à {now.hour}&nbsp;h, aujourd&apos;hui{" "}
            <span className="font-semibold text-fg tabular-nums">
              {Math.round(current.taux_occupation as number)}&nbsp;%
            </span>{" "}
            <span className={usualDelta >= 5 ? "text-crit" : usualDelta <= -5 ? "text-ok" : ""}>
              ({usualDelta >= 5 ? "plus achalandée" : usualDelta <= -5 ? "moins achalandée" : "comme d'habitude"}
              {Math.abs(usualDelta) >= 5 ? `, ${usualDelta > 0 ? "+" : ""}${usualDelta}\u00a0pts` : ""})
            </span>
          </p>
        </div>
      )}

      {/* Usual week — heat map */}
      {profile.size > 0 && (
        <div className="rounded-xl border border-line bg-card p-4 space-y-3">
          <h2 className="font-semibold">Achalandage habituel par heure</h2>
          {calmToday.length > 0 && (
            <p className="text-sm text-muted">
              Le {weekdayName(now.dow)}, c&apos;est habituellement plus calme vers{" "}
              <strong className="text-fg">{calmToday.map((c) => `${c.hour}\u00a0h`).join(", ")}</strong>.
            </p>
          )}
          <WeeklyHeatmap profile={profile} now={now} />
          <p className="text-xs text-muted">
            Ces tendances servent à planifier une visite non urgente. En cas d&apos;urgence, n&apos;attendez
            pas : composez le 911 ou appelez Info-Santé au 811.
          </p>
        </div>
      )}

      {/* Trend chart */}
      <div className="rounded-xl border border-line bg-card p-4">
        <h2 className="font-semibold mb-3">Les 7 derniers jours</h2>
        <TrendChart data={trend} />
      </div>

      <p className="text-xs leading-relaxed text-muted">
        Le nombre de personnes en attente est un portrait en direct. Le temps avant de voir un médecin
        dépend de la priorité attribuée au triage et n&apos;est pas fourni par le relevé horaire.
      </p>
    </div>
  );
}
