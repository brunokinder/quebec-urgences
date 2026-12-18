import type { HourlyProfileCell } from "@quebec-urgences/shared";
import { PROFILE_MIN_SAMPLES, PROFILE_WEEKS } from "@quebec-urgences/shared";
import { WEEK_ROWS } from "@/lib/trends";

interface Props {
  /** Indexed by `${dow}-${hour}`, already filtered to cells with enough samples. */
  profile: Map<string, HourlyProfileCell>;
  /** Highlight the current weekday × hour. */
  now: { dow: number; hour: number };
}

/** Background class for a median rate — same colour scale as the rest of the app. */
function cellClass(rate: number): string {
  if (rate >= 130) return "bg-crit-fill";
  if (rate >= 100) return "bg-crit-fill/55";
  if (rate >= 80) return "bg-warn-fill/65";
  if (rate >= 60) return "bg-ok-fill/55";
  return "bg-ok-fill/25";
}

const LEGEND = [
  { cls: "bg-ok-fill/25", label: "< 60 %" },
  { cls: "bg-ok-fill/55", label: "60–80 %" },
  { cls: "bg-warn-fill/65", label: "80–100 %" },
  { cls: "bg-crit-fill/55", label: "100–130 %" },
  { cls: "bg-crit-fill", label: "> 130 %" },
];

const HOURS = Array.from({ length: 24 }, (_, h) => h);

function Cell({ profile, now, dow, hour, className }: Props & { dow: number; hour: number; className: string }) {
  const cell = profile.get(`${dow}-${hour}`);
  const isNow = dow === now.dow && hour === now.hour;
  const day = WEEK_ROWS.find((r) => r.dow === dow)?.long ?? "";
  const label = cell
    ? `${day} ${hour} h : médiane ${Math.round(cell.median_taux)} % (${cell.samples} relevés)`
    : `${day} ${hour} h : pas assez de données`;
  return (
    <td
      title={label}
      aria-label={label}
      className={`${className} rounded-xs ${cell ? cellClass(cell.median_taux) : "bg-subtle"} ${
        isNow ? "outline-2 outline-offset-1 outline-fg" : ""
      }`}
    />
  );
}

/**
 * Weekday × hour grid of the usual (median) occupation over the last weeks.
 * Phones get it turned on its side (hours down, days across) so the whole
 * day fits without scrolling sideways. Server component: plain tables.
 */
export function WeeklyHeatmap({ profile, now }: Props) {
  const caption = (
    <caption className="sr-only">
      Taux d&apos;occupation médian par jour et par heure, {PROFILE_WEEKS} dernières semaines
    </caption>
  );

  return (
    <div className="space-y-3">
      {/* Phone: 24 rows × 7 days */}
      <table className="sm:hidden w-full border-separate border-spacing-[3px] text-[11px] text-muted">
        {caption}
        <thead>
          <tr>
            <th scope="col" className="w-9" />
            {WEEK_ROWS.map((d) => (
              <th key={d.dow} scope="col" className={`font-medium ${d.dow === now.dow ? "text-fg" : ""}`}>
                {d.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {HOURS.map((h) => (
            <tr key={h}>
              <th scope="row" className="font-normal text-right pr-1.5 tabular-nums leading-none">
                {h % 3 === 0 ? `${h} h` : ""}
              </th>
              {WEEK_ROWS.map((d) => (
                <Cell key={d.dow} profile={profile} now={now} dow={d.dow} hour={h} className="h-3.5" />
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Wider screens: 7 rows × 24 hours */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-separate border-spacing-[2px] text-[11px] text-muted">
          {caption}
          <thead>
            <tr>
              <th scope="col" className="w-9" />
              {HOURS.map((h) => (
                <th key={h} scope="col" className="font-normal tabular-nums">
                  {h % 3 === 0 ? `${h} h` : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WEEK_ROWS.map((d) => (
              <tr key={d.dow}>
                <th scope="row" className={`font-medium text-left pr-1 ${d.dow === now.dow ? "text-fg" : ""}`}>
                  {d.short}
                </th>
                {HOURS.map((h) => (
                  <Cell key={h} profile={profile} now={now} dow={d.dow} hour={h} className="h-6" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        {LEGEND.map((l) => (
          <li key={l.label} className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-xs ${l.cls}`} aria-hidden="true" />
            {l.label}
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs outline-2 outline-offset-1 outline-fg" aria-hidden="true" />
          maintenant
        </li>
      </ul>
      <p className="text-xs text-muted">
        Médiane des relevés horaires des {PROFILE_WEEKS} dernières semaines (case grise : moins de{" "}
        {PROFILE_MIN_SAMPLES} relevés).
      </p>
    </div>
  );
}
