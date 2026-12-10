import type { Locale } from './topics';

const art = 'https://galleryplovdiv.com/en/home/contact-us';
const churches = 'https://www.plovdiv.bg/en/tourists/sight-seeing/churches/';
const museums = 'https://www.plovdiv.bg/en/tourists/sight-seeing/museums/';
const oldTown = 'https://oldplovdiv.bg/en/tickets';
type Day = 'moSa' | 'daily' | 'weekdays' | 'weekend' | 'tuFr' | 'sat' | 'mayOct' | 'novApr' | 'winter' | 'summer';
type Visit = { hours?: [Day, string][]; official?: string; fares?: number[]; tickets?: string };
const historyMuseum = 'https://rimplovdiv.com/en/contact-us/';
const historyHours: [Day, string][] = [['moSa', '08:00–17:00']];
const galleryWeek: [Day, string][] = [['weekdays', '09:30–18:00'], ['sat', '10:00–18:00']];
const visits: Record<string, Visit> = {
  'nebet-tepe': { hours: [['daily', '']], official: 'https://ramplovdiv.com/режим-на-посещения/' },
  'city-art-gallery': { hours: [['tuFr', '09:30–18:00'], ['weekend', '10:00–18:00']], official: art },
  'georgi-bozhilov-gallery': { hours: [['weekdays', '09:30–18:00']], official: art },
  'encho-pironkov-gallery': { hours: galleryWeek, official: art },
  'tsanko-lavrenov-gallery': { hours: galleryWeek, official: art },
  'icons-gallery': { hours: [['tuFr', '09:30–18:00'], ['weekend', '10:00–18:00']], official: art },
  'archaeological-museum': { hours: [['mayOct', '10:00–18:00'], ['novApr', '09:30–17:00']], official: museums },
  'ethnographic-museum': { official: 'https://ethnograph.info/en/visit/' },
  'unification-museum': { hours: historyHours, official: historyMuseum },
  'bulgarian-revival-museum': { hours: historyHours, official: historyMuseum },
  'hristo-danov-house': { hours: historyHours, official: historyMuseum },
  'natural-history-museum': { hours: [['weekdays','08:30–17:00'], ['weekend','09:00–17:00']], fares: [5,3,1], tickets: 'https://rnhm.org/en/price/', official: 'https://rnhm.org/контакти/' },
  'st-marina-church': { hours: [['daily','07:00–20:00']], official: churches },
  'st-nedelya-church': { hours: [['daily','08:00–18:00']], official: churches },
  'constantine-helena-church': { hours: [['winter','08:00–17:30'], ['summer','08:00–20:00']], official: churches },
  'assumption-cathedral': { hours: [['daily','07:00–19:00']], official: churches },
  'dzhumaya-mosque': { hours: [['daily','06:00–23:00']], official: churches },
  'imaret-mosque': { hours: [['daily','09:00–23:00']], official: churches },
  'eirene-mosaics': { official: oldTown, tickets: oldTown },
  'roman-stadium': { fares: [3.68], tickets: oldTown },
  'bishops-basilica': { fares: [7.57,3.58], tickets: oldTown },
};
const municipalTicket = new Set(['balabanov-house','hindliyan-house','nedkovich-house','klianti-house','hippocrates-pharmacy','small-basilica','stambolyan-house','zlatyu-boyadzhiev-gallery','ancient-theatre']);
const words = {
  en: { moSa:'Mon–Sat', daily:'Daily', weekdays:'Mon–Fri', weekend:'Sat–Sun', tuFr:'Tue–Fri', sat:'Saturday', mayOct:'May–Oct · Tue–Sun', novApr:'Nov–Apr · Tue–Sat', winter:'Winter', summer:'Summer', adult:'Adult', student:'Pupil or student', child:'Child under 7', cinema:'Adult · 3D cinema' },
  bg: { moSa:'Пн–сб', daily:'Всеки ден', weekdays:'Пн–пт', weekend:'Сб–нд', tuFr:'Вт–пт', sat:'Събота', mayOct:'Май–октомври · вт–нд', novApr:'Ноември–април · вт–сб', winter:'Зима', summer:'Лято', adult:'Възрастен', student:'Ученик или студент', child:'Дете до 7 г.', cinema:'Възрастен · 3D кино' },
  zh: { moSa:'周一至周六', daily:'每日', weekdays:'周一至周五', weekend:'周六、周日', tuFr:'周二至周五', sat:'周六', mayOct:'5月至10月 · 周二至周日', novApr:'11月至4月 · 周二至周六', winter:'冬季', summer:'夏季', adult:'成人', student:'学生', child:'未满7岁儿童', cinema:'成人 · 3D影院' },
};
export function visitorDetails(slug: string, locale: Locale) {
  const visit = visits[slug];
  const t = words[locale];
  const fares = visit?.fares ?? (municipalTicket.has(slug) ? [3.58,1.53] : []);
  const labels = [slug === 'roman-stadium' ? t.cinema : t.adult, t.student, t.child];
  return {
    hours: visit?.hours?.map(([day, time]) => `${[t[day], time].filter(Boolean).join(' ')}`).join(' · '),
    official: visit?.official,
    tickets: visit?.tickets ?? (municipalTicket.has(slug) ? oldTown : undefined),
    price: fares.map((fare, i) => `${labels[i]} ${new Intl.NumberFormat(locale, {style:'currency',currency:'EUR'}).format(fare)}`).join(' · '),
  };
}
