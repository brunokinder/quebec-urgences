import type { OccupationLevel } from "@quebec-urgences/shared";

/**
 * Wording and colours for each occupation level, shared by every component.
 * The words describe how full the stretchers are, not how fast someone will
 * be seen: triage decides that.
 */
export const LEVEL_STYLE: Record<
  OccupationLevel,
  { label: string; text: string; pill: string; fill: string }
> = {
  normal: {
    label: "Peu achalandée",
    text: "text-ok",
    pill: "bg-ok-fill/12 text-ok ring-1 ring-inset ring-ok-fill/30",
    fill: "bg-ok-fill",
  },
  high: {
    label: "Achalandée",
    text: "text-warn",
    pill: "bg-warn-fill/12 text-warn ring-1 ring-inset ring-warn-fill/35",
    fill: "bg-warn-fill",
  },
  critical: {
    label: "Saturée",
    text: "text-crit",
    pill: "bg-crit-fill/12 text-crit ring-1 ring-inset ring-crit-fill/35",
    fill: "bg-crit-fill",
  },
  unknown: {
    label: "Aucune donnée",
    text: "text-faint",
    pill: "bg-subtle text-faint ring-1 ring-inset ring-line",
    fill: "bg-line",
  },
};

/** "258 %" in Quebec French, or an em dash. */
export function formatRate(rate: number | null | undefined): string {
  return rate == null ? "—" : `${Math.round(rate)} %`;
}

/** "0,6 km" / "12 km" in Quebec French. */
export function formatDistance(km: number): string {
  if (km < 10) return `${km.toLocaleString("fr-CA", { maximumFractionDigits: 1 })} km`;
  return `${Math.round(km)} km`;
}

/** Lower-case, accent-free text for forgiving search ("hopital" finds "Hôpital"). */
export function searchKey(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/**
 * Search for the hospital in Google Maps: opens the app when installed, the
 * website otherwise. Searches by name because our coordinates are approximate.
 */
export function directionsUrl(name: string, region: string): string {
  const q = `${name}, ${region}, Québec`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
