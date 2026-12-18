"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { HospitalTrend, UrgenceSnapshot } from "@quebec-urgences/shared";
import { hasCurrentRate, occupationLevel } from "@quebec-urgences/shared";
import { HospitalCard } from "./HospitalCard";
import { getHospitalCoords, distanceKm } from "@/lib/hospitalCoordinates";
import { FSA_COORDS, getCoordsByFsa } from "@/lib/fsaCoordinates";
import { formatHospitalName } from "@/lib/formatHospitalName";
import { LEVEL_STYLE, formatDistance, formatRate, searchKey } from "@/lib/levels";
import { specialtyOf } from "@/lib/specialty";

interface Props {
  snapshots: UrgenceSnapshot[];
  /** Keyed by nom_installation; empty when trend data is unavailable. */
  trends?: Record<string, HospitalTrend>;
  /** Region filter from the URL (?region=), if any. */
  region?: string;
  /** Every region, for the filter. */
  regions: string[];
}

type Place = { coords: [number, number]; label: string };

type LocationState =
  | { status: "idle" }
  | { status: "loading" }
  | ({ status: "detected" } & Place)
  | { status: "error"; message: string };

type Item = { snapshot: UrgenceSnapshot; distance?: number; approximate?: boolean };

/** Rows shown before "Voir les autres" when sorted by distance. */
const INITIAL_COUNT = 10;
/** The calmest-nearby pick looks at this many of the closest hospitals… */
const NEARBY_CANDIDATES = 5;
/** …that are at most this much farther than the closest one (km). */
const NEARBY_EXTRA_KM = 20;
/** Remembered on this device only, so returning visitors skip the location step. */
const STORAGE_KEY = "urgences:lieu";

function loadPlace(): Place | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Place;
    return Array.isArray(p.coords) && p.coords.length === 2 && typeof p.label === "string" ? p : null;
  } catch {
    return null;
  }
}

function savePlace(p: Place | null) {
  try {
    if (p) localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or storage disabled: the location just isn't remembered.
  }
}

async function geocodePostalCode(raw: string): Promise<[number, number] | null> {
  const fsa = raw.trim().slice(0, 3).toUpperCase();
  if (!/^[GHJ][0-9][A-Z]$/.test(fsa)) return null;

  const local = getCoordsByFsa(fsa);
  if (local) return local;

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(fsa)}&countrycodes=ca&format=json&limit=1`,
      { headers: { "Accept-Language": "fr" } }
    );
    const data = await res.json();
    if (!data.length) return null;
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  } catch {
    return null;
  }
}

/** Unknown or stale rates sort last so they never look like the best option. */
function byRate(a: UrgenceSnapshot, b: UrgenceSnapshot): number {
  const aOk = hasCurrentRate(a);
  const bOk = hasCurrentRate(b);
  if (aOk !== bOk) return aOk ? -1 : 1;
  return (a.taux_occupation ?? 0) - (b.taux_occupation ?? 0);
}

export function HospitalCards({ snapshots, trends = {}, region, regions }: Props) {
  const router = useRouter();
  const [location, setLocation] = useState<LocationState>({ status: "idle" });
  const [showAll, setShowAll] = useState(false);
  const [postalInput, setPostalInput] = useState("");
  const [postalLoading, setPostalLoading] = useState(false);
  const [search, setSearch] = useState("");

  const applyPlace = useCallback((place: Place) => {
    setLocation({ status: "detected", ...place });
    savePlace(place);
    setShowAll(false);
  }, []);

  const detect = useCallback(() => {
    if (!navigator.geolocation) {
      setLocation({ status: "error", message: "La localisation n'est pas disponible sur cet appareil." });
      return;
    }
    setLocation({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // ~1 km precision is plenty to sort hospitals, and is all we keep.
        const round = (n: number) => Math.round(n * 100) / 100;
        applyPlace({ coords: [round(pos.coords.latitude), round(pos.coords.longitude)], label: "votre position" });
      },
      () => {
        setLocation({ status: "error", message: "Position refusée. Entrez plutôt votre code postal." });
      },
      { maximumAge: 10 * 60_000, timeout: 15_000 }
    );
  }, [applyPlace]);

  useEffect(() => {
    // A place chosen on an earlier visit wins; otherwise use the device
    // position silently if the browser already allows it.
    const saved = loadPlace();
    if (saved) {
      setLocation({ status: "detected", ...saved });
      return;
    }
    if (!navigator.permissions) return;
    navigator.permissions
      .query({ name: "geolocation" as PermissionName })
      .then((result) => {
        if (result.state === "granted") detect();
      })
      .catch(() => {});
  }, [detect]);

  async function handlePostalSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!postalInput.trim()) return;
    setPostalLoading(true);
    const coords = await geocodePostalCode(postalInput);
    setPostalLoading(false);
    if (coords) {
      applyPlace({ coords, label: postalInput.trim().slice(0, 3).toUpperCase() });
    } else {
      setLocation({ status: "error", message: "Code postal introuvable. Essayez les 3 premiers caractères, ex. H3A." });
    }
  }

  function clearLocation() {
    setLocation({ status: "idle" });
    savePlace(null);
    setPostalInput("");
  }

  function selectRegion(value: string) {
    router.replace(value ? `/?region=${encodeURIComponent(value)}#urgences` : "/#urgences", { scroll: false });
  }

  const located = location.status === "detected" ? location : null;

  const items = useMemo((): Item[] => {
    const inRegion = region ? snapshots.filter((s) => s.region === region) : snapshots;
    if (!located) {
      // Without a location: calmest first (only shown once narrowed to a region or a search).
      return [...inRegion].sort(byRate).map((s) => ({ snapshot: s }));
    }
    return inRegion
      .map((s) => {
        const { coords, approximate } = getHospitalCoords(s.nom_installation, s.region);
        return { snapshot: s, distance: distanceKm(located.coords, coords), approximate };
      })
      .sort((a, b) => a.distance - b.distance);
  }, [snapshots, located, region]);

  const filtered = useMemo((): Item[] => {
    const q = searchKey(search.trim());
    if (!q) return items;
    return items.filter(
      ({ snapshot: s }) =>
        searchKey(s.nom_installation).includes(q) || searchKey(s.region).includes(q)
    );
  }, [items, search]);

  // Among the closest general emergency departments with current data, the least busy one.
  const calmestNearby = useMemo(() => {
    if (!located || search) return null;
    const near = items.filter(
      (i) => !i.approximate && hasCurrentRate(i.snapshot) && !specialtyOf(i.snapshot.nom_installation)
    );
    if (near.length < 2) return null;
    const limit = near[0].distance! + NEARBY_EXTRA_KM;
    const candidates = near.slice(0, NEARBY_CANDIDATES).filter((i) => i.distance! <= limit);
    if (candidates.length < 2) return null;
    const best = candidates.reduce((a, b) => (byRate(a.snapshot, b.snapshot) <= 0 ? a : b));
    return { best, count: candidates.length };
  }, [items, located, search]);

  // With no location, region or search there is no sensible order for 120
  // hospitals across the province: ask to narrow down instead of listing.
  const narrowed = Boolean(located || region || search.trim());
  const capped = !showAll && Boolean(located) && !search && !region;
  const visible = capped ? filtered.slice(0, INITIAL_COUNT) : filtered;
  const hiddenCount = filtered.length - visible.length;

  const heading = located
    ? `Les plus proches de ${located.label === "votre position" ? "vous" : located.label}`
    : region
    ? `${region} : de la moins à la plus achalandée`
    : search.trim()
    ? "Résultats, de la moins à la plus achalandée"
    : "Ou cherchez par nom ou par région";

  return (
    <section id="urgences" aria-labelledby="urgences-titre" className="space-y-4 scroll-mt-4">
      {/* Where are you? Until we know, the list is sorted by region. */}
      {located ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-card pl-4 pr-2 py-1.5">
          <p className="flex items-center gap-2 text-sm min-w-0">
            <PinIcon className="w-4 h-4 shrink-0 text-link" />
            <span className="truncate">
              Trié par distance de <strong>{located.label}</strong>
            </span>
          </p>
          <button
            onClick={clearLocation}
            className="shrink-0 min-h-11 px-3 rounded-lg text-sm font-medium text-link hover:bg-subtle transition-colors"
          >
            Changer
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-card p-4 space-y-3">
          <div>
            <h2 className="font-semibold">Trouver une urgence près de vous</h2>
            <p className="text-sm text-muted mt-0.5">
              Triez la liste par distance, avec votre position ou votre code postal.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={detect}
              disabled={location.status === "loading"}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-lg bg-accent text-white font-medium hover:bg-accent-hover disabled:opacity-60 transition-colors"
            >
              <PinIcon className="w-4 h-4" />
              {location.status === "loading" ? "Localisation…" : "Utiliser ma position"}
            </button>
            <form onSubmit={handlePostalSubmit} className="flex gap-2 sm:flex-1">
              <datalist id="fsa-list">
                {Object.entries(FSA_COORDS).map(([fsa, { label }]) => (
                  <option key={fsa} value={fsa}>{label}</option>
                ))}
              </datalist>
              <input
                type="text"
                aria-label="Code postal"
                value={postalInput}
                onChange={(e) => setPostalInput(e.target.value.toUpperCase())}
                placeholder="ou code postal, ex. H3A"
                maxLength={7}
                list="fsa-list"
                autoComplete="postal-code"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="search"
                className="min-w-0 flex-1 sm:max-w-56 min-h-11 rounded-lg border border-field bg-page px-3 text-base placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={postalLoading || !postalInput.trim()}
                className="shrink-0 min-h-11 px-4 rounded-lg border border-field font-medium hover:bg-subtle disabled:opacity-50 transition-colors"
              >
                {postalLoading ? "…" : "Trier"}
              </button>
            </form>
          </div>
          <div aria-live="polite">
            {location.status === "error" && <p className="text-sm text-crit">{location.message}</p>}
          </div>
        </div>
      )}

      {calmestNearby && (
        <Link
          href={`/hopital/${encodeURIComponent(calmestNearby.best.snapshot.nom_installation)}`}
          className="block rounded-xl border border-accent/40 bg-accent/6 px-4 py-3 hover:bg-accent/10 transition-colors"
        >
          <p className="text-xs font-medium text-link">
            La moins achalandée des {calmestNearby.count} urgences générales les plus proches
          </p>
          <p className="mt-0.5 flex items-baseline justify-between gap-3">
            <span className="font-semibold leading-snug">
              {formatHospitalName(calmestNearby.best.snapshot.nom_installation)}
            </span>
            <span
              className={`shrink-0 font-bold tabular-nums ${LEVEL_STYLE[occupationLevel(calmestNearby.best.snapshot.taux_occupation)].text}`}
            >
              {formatRate(calmestNearby.best.snapshot.taux_occupation)}
            </span>
          </p>
          <p className="text-sm text-muted tabular-nums">à {formatDistance(calmestNearby.best.distance!)}</p>
        </Link>
      )}

      <div className="space-y-3">
        <h2 id="urgences-titre" className="font-semibold">{heading}</h2>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="search"
            aria-label="Rechercher une urgence"
            placeholder="Rechercher un hôpital, une ville…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            enterKeyHint="search"
            className="min-w-0 flex-1 min-h-11 rounded-lg border border-field bg-card px-3 text-base placeholder:text-faint"
          />
          <select
            aria-label="Région"
            value={region ?? ""}
            onChange={(e) => selectRegion(e.target.value)}
            className="sm:w-60 min-h-11 rounded-lg border border-field bg-card px-2 text-base"
          >
            <option value="">Toutes les régions</option>
            {[...regions].sort((a, b) => a.localeCompare(b, "fr")).map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      {narrowed ? (
        <ul className="grid gap-2 md:grid-cols-2">
          {visible.map((item) => (
            <li key={item.snapshot.id} className="grid">
              <HospitalCard
                snapshot={item.snapshot}
                distance={item.approximate ? undefined : item.distance}
                trend={trends[item.snapshot.nom_installation]}
                showRegion={!region}
              />
            </li>
          ))}
          {visible.length === 0 && (
            <li className="col-span-full py-6 text-center text-sm text-muted">
              Aucun résultat pour «&nbsp;{search}&nbsp;»
            </li>
          )}
        </ul>
      ) : (
        <p className="text-sm text-muted">
          Tapez un nom d&apos;hôpital ou de ville, choisissez une région dans le menu, ou touchez une
          région dans le portrait plus bas.
        </p>
      )}

      {hiddenCount > 0 && (
        <button
          onClick={() => setShowAll(true)}
          className="w-full min-h-11 rounded-xl border border-line bg-card font-medium text-link hover:bg-hover transition-colors"
        >
          Voir les {hiddenCount} autres urgences
        </button>
      )}
    </section>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
