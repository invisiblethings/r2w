import type { Clinic, Surgeon } from './pages';
import type { Locale } from '../site.config';

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** "Dr. Emrah Arslan, plastic surgeon at Hygeia Hospital Tirana", in the page's language. */
export function surgeonAlt(surgeon: Surgeon, locale: Locale, clinic?: Clinic): string {
  const name = surgeon.data.name;
  const specialty = lowerFirst(surgeon.data.specialty[locale] ?? surgeon.data.specialty.en ?? '');
  const where = clinic ? (clinic.data.shortName ?? clinic.data.name) : undefined;
  const at = { en: 'at', it: 'presso', sq: 'në' }[locale];
  return where ? `${name}, ${specialty} ${at} ${where}` : `${name}, ${specialty}`;
}

/** Logo or photo of a clinic, in the page's language. */
export function clinicAlt(clinic: Clinic, locale: Locale): string {
  const name = clinic.data.shortName ?? clinic.data.name;
  const isLogo = /logo/i.test(clinic.data.image?.src ?? '');
  if (isLogo) return { en: `${name} logo`, it: `Logo di ${name}`, sq: `Logoja e ${name}` }[locale];
  return { en: `${name}, ${clinic.data.city}`, it: `${name}, ${clinic.data.city}`, sq: `${name}, ${clinic.data.city}` }[locale];
}
