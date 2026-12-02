export type HeroPlan = { data: string; days: number; price: string };
export type HeroCountry = {
  slug: string;
  name: { en: string; ru: string };
  flag: string;
  popular?: boolean;
  plans: HeroPlan[];
};

import prices from './prices.json';

const fmt = (v: number) => `€${v.toFixed(2)}`;
// Prices come from the partner price list (EUR), keyed by English country name.
export const plansFor = (en: string): HeroPlan[] =>
  ((prices as Record<string, number[][]>)[en === 'United States' ? 'USA' : en] ?? [])
    .slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([gb, days, price]) => ({ data: `${gb} GB`, days, price: fmt(price) }));

const rawHeroCountries: HeroCountry[] = [
  { slug: 'turkey',   name: { en: 'Turkey',   ru: 'Турция' },  flag: '🇹🇷', popular: true, plans: [] },
  { slug: 'thailand', name: { en: 'Thailand', ru: 'Таиланд' }, flag: '🇹🇭', plans: [] },
  { slug: 'europe',   name: { en: 'Europe',   ru: 'Европа' },  flag: '🇪🇺', plans: [] },
  { slug: 'usa',      name: { en: 'USA',      ru: 'США' },     flag: '🇺🇸', plans: [] },
  { slug: 'japan',    name: { en: 'Japan',    ru: 'Япония' },  flag: '🇯🇵', plans: [] },
  // extra searchable countries
  { slug: 'italy',       name: { en: 'Italy',       ru: 'Италия' },       flag: '🇮🇹', plans: [] },
  { slug: 'france',      name: { en: 'France',      ru: 'Франция' },      flag: '🇫🇷', plans: [] },
  { slug: 'uk',          name: { en: 'United Kingdom', ru: 'Великобритания' }, flag: '🇬🇧', plans: [] },
  { slug: 'vietnam',     name: { en: 'Vietnam',     ru: 'Вьетнам' },      flag: '🇻🇳', plans: [] },
  { slug: 'indonesia',   name: { en: 'Indonesia',   ru: 'Индонезия' },    flag: '🇮🇩', plans: [] },
  { slug: 'south-korea', name: { en: 'South Korea', ru: 'Южная Корея' }, flag: '🇰🇷', plans: [] },
  { slug: 'singapore',   name: { en: 'Singapore',   ru: 'Сингапур' },     flag: '🇸🇬', plans: [] },
  { slug: 'canada',      name: { en: 'Canada',      ru: 'Канада' },       flag: '🇨🇦', plans: [] },
  { slug: 'mexico',      name: { en: 'Mexico',      ru: 'Мексика' },      flag: '🇲🇽', plans: [] },
  { slug: 'brazil',      name: { en: 'Brazil',      ru: 'Бразилия' },     flag: '🇧🇷', plans: [] },
  { slug: 'egypt',       name: { en: 'Egypt',       ru: 'Египет' },       flag: '🇪🇬', plans: [] },
  { slug: 'morocco',     name: { en: 'Morocco',     ru: 'Марокко' },      flag: '🇲🇦', plans: [] },
  { slug: 'australia',   name: { en: 'Australia',   ru: 'Австралия' },    flag: '🇦🇺', plans: [] },
];

// Every other country from the partner price list, so search finds all of them.
const enNames = new Intl.DisplayNames(['en'], { type: 'region' });
const ruNames = new Intl.DisplayNames(['ru'], { type: 'region' });
const codeByEn: Record<string, string> = {};
for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
  const code = String.fromCharCode(a, b);
  try { const n = enNames.of(code); if (n && n !== code) codeByEn[n] = code; } catch { /* skip */ }
}
codeByEn['Hong Kong'] = 'HK';
codeByEn['Czechia'] ??= 'CZ';
const known = new Set(rawHeroCountries.map((c) => c.name.en === 'USA' ? 'USA' : c.name.en));
const extraCountries: HeroCountry[] = Object.keys(prices as Record<string, unknown>)
  .filter((en) => !known.has(en) && codeByEn[en])
  .sort((x, y) => x.localeCompare(y))
  .map((en) => {
    const code = codeByEn[en];
    return { slug: code.toLowerCase(), name: { en, ru: code === 'HK' ? 'Гонконг' : ruNames.of(code) ?? en }, flag: '', plans: [] };
  });

export const heroCountries = [...rawHeroCountries, ...extraCountries]
  .map((c) => ({ ...c, plans: plansFor(c.name.en) }))
  .filter((c) => c.plans.length);

export const heroChipSlugs = ['turkey', 'thailand', 'europe', 'usa', 'japan'];
