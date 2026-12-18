/**
 * Emergency departments that serve one kind of patient. They often look calm
 * next to general hospitals, so they're labelled in the list and never offered
 * as the "least busy nearby" pick for an adult with an unknown problem.
 */
const SPECIALTIES: Array<{ label: string; patterns: RegExp[] }> = [
  {
    label: "Pédiatrie",
    patterns: [/POUR ENFANTS/, /SAINTE-JUSTINE/],
  },
  {
    label: "Santé mentale",
    patterns: [/SANTE MENTALE/, /\bDOUGLAS\b/, /ALBERT-PREVOST/],
  },
  {
    label: "Cardiologie",
    patterns: [/CARDIOLOGIE/],
  },
];

/** The specialty of an installation, or null for a general emergency department. */
export function specialtyOf(name: string): string | null {
  const key = name.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return SPECIALTIES.find((s) => s.patterns.some((p) => p.test(key)))?.label ?? null;
}
