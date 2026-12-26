// Début du poste actuel (month : 1 = janvier).
const CURRENT_JOB_START = { year: 2026, month: 7 };
/** Durée du stage (février à mai 2026), en mois. */
export const INTERNSHIP_MONTHS = 4;

/**
 * Durée du poste actuel jusqu'à aujourd'hui, mois en cours inclus,
 * plus les éventuels mois précédents. Exemple : « 1 an 2 mois ».
 */
export function experienceDuration(lang: 'fr' | 'en', previousMonths = 0, today = new Date()): string {
  const total = previousMonths
    + (today.getFullYear() - CURRENT_JOB_START.year) * 12
    + today.getMonth() + 1 - CURRENT_JOB_START.month + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const plural = (count: number, one: string, many: string) => `${count} ${count > 1 ? many : one}`;
  return [
    years ? plural(years, lang === 'fr' ? 'an' : 'year', lang === 'fr' ? 'ans' : 'years') : '',
    months ? plural(months, lang === 'fr' ? 'mois' : 'month', lang === 'fr' ? 'mois' : 'months') : ''
  ].filter(Boolean).join(' ');
}
