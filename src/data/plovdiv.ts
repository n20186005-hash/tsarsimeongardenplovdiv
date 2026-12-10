import catalog from './plovdiv-places.json';
import type { Locale, TopicContent, TopicDef } from './topics';

const copy = {
  en: {
    labels: ['Visitor information', 'Management', 'Address', 'Hours & tickets', 'Getting there from the garden', 'Visitor ratings & reviews', 'Open in Google Maps', 'Read Google Maps reviews', 'Visit Plovdiv visitor votes', 'Plan your visit', 'Official visitor information', 'Photograph: Visit Plovdiv', 'Nearby sights', 'Follow the entrance on the map'],
    kind: {
      old: 'Municipal Institute Ancient Plovdiv', history: 'Regional History Museum – Plovdiv', museum: '', art: 'Plovdiv City Art Gallery',
      church: 'Plovdiv Orthodox Diocese', mosque: '', outdoor: '', exterior: '', ticket: '',
    },
    access: {
      indoor: 'Check the venue’s current hours and admission before setting out. Holiday hours can differ.',
      outdoor: 'Visit in daylight for a clearer view of the site and safer footing.',
      church: 'Visit between services. Keep voices low and ask before taking pictures indoors.',
      mosque: 'Plan an exterior stop around prayer times and ask at the entrance about visitor access.',
      exterior: 'See the building from the public street. Check the venue programme for any interior visits.',
      ticket: 'Check the venue’s schedule and ticket conditions before leaving the garden.',
    },
    directions: 'Start at Central Square, beside Tsar Simeon Garden, and use the destination pin to choose the last street and entrance. If driving, use signed public parking and finish on foot.',
    questions: ['What should I look for first?', 'Where should I start from the garden?', 'When should I go?', 'How do I find the entrance?', 'Where can I read visitor reviews?'],
    review: 'Use the location listing to read visitor accounts and see recent photos before you go.',
    title: (name: string) => `${name}, Plovdiv | Visitor Guide`,
    directory: 'Explore museums, galleries, churches and outdoor sights from Tsar Simeon Garden. Each guide includes a destination map and practical tips for the visit.',
  },
  bg: {
    labels: ['Информация за посещение', 'Управление', 'Адрес', 'Работно време и билети', 'От градината до обекта', 'Оценки и отзиви', 'Отворете в Google Maps', 'Прочетете отзивите в Google Maps', 'Гласове на посетители във Visit Plovdiv', 'Планирайте посещението', 'Официална информация за посещение', 'Снимка: Visit Plovdiv', 'Забележителности наблизо', 'Следвайте входа на картата'],
    kind: {
      old: 'Общински институт „Старинен Пловдив“', history: 'Регионален исторически музей – Пловдив', museum: '', art: 'Градска художествена галерия – Пловдив',
      church: 'Пловдивска митрополия', mosque: '', outdoor: '', exterior: '', ticket: '',
    },
    access: {
      indoor: 'Проверете работното време и условията за вход преди тръгване. По празници графикът може да е различен.',
      outdoor: 'Посетете мястото по светло за по-добра гледка и видимост по пътеките.',
      church: 'Посетете храма между службите. Говорете тихо и попитайте, преди да снимате вътре.',
      mosque: 'Съобразете спирката отвън с молитвите и попитайте на входа за достъп на посетители.',
      exterior: 'Разгледайте сградата от улицата. За посещения вътре вижте програмата на обекта.',
      ticket: 'Проверете програмата и условията за билети, преди да тръгнете от градината.',
    },
    directions: 'Тръгнете от Централния площад до Цар Симеоновата градина и използвайте пина за последната улица и входа. С кола оставете автомобила на обозначен обществен паркинг и продължете пеша.',
    questions: ['Кое да разгледам първо?', 'Откъде да тръгна от градината?', 'Кога да отида?', 'Как да намеря входа?', 'Къде да прочета отзиви от посетители?'],
    review: 'Вижте отзивите и последните снимки в профила на обекта, преди да тръгнете.',
    title: (name: string) => `${name}, Пловдив | Пътеводител`,
    directory: 'От Цар Симеоновата градина разгледайте музеи, галерии, храмове и места на открито. Всеки пътеводител включва карта и практични съвети за посещение.',
  },
  zh: {
    labels: ['游览基础信息', '管理主体', '地址', '开放时间与票价', '从花园怎么走', '游客评分与评价', '在 Google 地图打开', '查看 Google 地图游客评价', 'Visit Plovdiv 游客投票', '游览建议', '馆方及旅游部门游览信息', '图片：Visit Plovdiv', '周边景点', '按地图查找入口'],
    kind: {
      old: '普罗夫迪夫市立老城管理机构', history: '普罗夫迪夫地区历史博物馆', museum: '', art: '普罗夫迪夫市立美术馆',
      church: '普罗夫迪夫东正教教区', mosque: '', outdoor: '', exterior: '', ticket: '',
    },
    access: {
      indoor: '出发前查当天开放时段和票价，遇节假日留意临时安排。',
      outdoor: '安排在白天游览，方便看清景物和脚下路况。',
      church: '选礼拜之间的时段进殿，放轻声音，室内拍照前先问现场人员。',
      mosque: '把外观游览安排在礼拜时段之外，想进内参观可在入口询问。',
      exterior: '沿公共街道看建筑外观，有意入内可先查看馆方活动安排。',
      ticket: '离开花园之前先看当日活动或发车安排，并查清购票条件。',
    },
    directions: '从沙皇西美昂花园旁的中央广场出发，最后一段按地图上的独立位置找街道与入口。自驾可停到有标识的公共停车场，再步行抵达。',
    questions: ['进门后先看什么？', '从花园哪里出发？', '什么时间去合适？', '入口怎么找？', '哪里可以看游客评价？'],
    review: '出发前可以打开该景点的地图条目，翻看近期游客评价与照片。',
    title: (name: string) => `普罗夫迪夫${name}游览指南`,
    directory: '从沙皇西美昂花园出发，逛普罗夫迪夫的博物馆、美术馆、教堂和户外景点。每篇都附独立地图与到访建议。',
  },
};

type Kind = keyof typeof copy.en.kind;
type Place = {
  slug: string;
  kind: Kind;
  names: Record<Locale, string>;
  address: string;
  source: string;
  manager?: Record<Locale, string>;
  detail?: Record<Locale, string>;
  guide?: Record<Locale, { history: string; walk: string; about?: string; route?: string[]; tip?: string; feature?: string; visitorFaq?: TopicContent['faq']; extraFaq?: { question: string; answer: string } }>;
  coords?: number[];
  rating?: number[];
  photo?: string;
  photoSource?: string;
  photoCredit?: string;
  photoAlt?: Record<Locale, string>;
  hours?: string[];
  tickets?: string;
};
const places = catalog as Place[];

const schedule = {
  en: { daily: 'Daily', 'tu-su': 'Tue–Sun', 'mo-sa': 'Mon–Sat', winter: 'Nov–Mar', summer: 'Apr–Oct', pause: 'Lunch break', tickets: 'Official ticket prices' },
  bg: { daily: 'Всеки ден', 'tu-su': 'Вт–нд', 'mo-sa': 'Пн–сб', winter: 'ное–март', summer: 'апр–окт', pause: 'Обедна почивка', tickets: 'Официални цени на билетите' },
  zh: { daily: '每日', 'tu-su': '周二至周日', 'mo-sa': '周一至周六', winter: '11月至3月', summer: '4月至10月', pause: '午休', tickets: '查看馆方票价' },
};

export function placeSchedule(place: Place, locale: Locale) {
  if (!place.hours) return undefined;
  const [days, first, second, pause] = place.hours;
  const labels = schedule[locale];
  return {
    summary: [
      labels[days as 'daily' | 'tu-su' | 'mo-sa'],
      second ? `${labels.winter} ${first} · ${labels.summer} ${second}` : first,
      pause && `${labels.pause} ${pause}`,
    ].filter(Boolean).join(' · '),
    tickets: labels.tickets,
  };
}

export function placeManager(place: Place, locale: Locale) {
  if (place.manager) return place.manager[locale];
  if (place.kind === 'museum') return place.names[locale];
  const municipal = { en: 'Plovdiv Municipality', bg: 'Община Пловдив', zh: '普罗夫迪夫市政府' };
  if (['central-square', 'kapana', 'main-pedestrian-street', 'childrens-railway', 'rowing-canal'].includes(place.slug)) {
    return municipal[locale];
  }
  if (place.slug === 'hisar-kapia' || place.slug === 'eastern-gate') return municipal[locale];
  if (place.kind === 'mosque') return { en: 'Regional Mufti’s Office – Plovdiv', bg: 'Районно мюфтийство – Пловдив', zh: '普罗夫迪夫地区穆夫提办公室' }[locale];
  if (['plovdiv-drama-theatre', 'international-fair', 'ivan-vazov-library'].includes(place.slug)) return place.names[locale];
  return copy[locale].kind[place.kind];
}

const locales = ['bg', 'en', 'zh'] as const;
export const nearbyCopy = copy;

export const guideLabels = {
  en: {
    about: (name: string) => `About ${name}`,
    manager: (name: string) => `Visitor arrangements are handled by ${name}.`,
    district: 'The house is part of the Ancient Plovdiv architectural reserve. See it from the public street.',
    walk: 'On foot and where to take photos',
    inside: 'What to look for',
    historyQuestion: 'What is the story behind this site?',
    photoQuestion: 'How should I walk around and where can I take photos?',
    choices: 'Museums, old houses and Roman remains',
    browse: 'See all nearby sights',
  },
  bg: {
    about: (name: string) => `За обекта: ${name}`,
    manager: (name: string) => `Посещенията се организират от ${name}.`,
    district: 'Къщата е в архитектурния резерват „Старинен Пловдив“. Разгледайте я от обществената улица.',
    walk: 'Пешеходен маршрут и места за снимки',
    inside: 'Какво да разгледате',
    historyQuestion: 'Каква е историята на обекта?',
    photoQuestion: 'Откъде да мина и къде да снимам?',
    choices: 'Музеи, старинни къщи и римски останки',
    browse: 'Всички забележителности наблизо',
  },
  zh: {
    about: (name: string) => `关于${name}`,
    manager: (name: string) => `此处由${name}负责日常管理或参观安排。`,
    district: '这座宅邸位于普罗夫迪夫老城建筑保护区，可以沿公共街道欣赏外观。',
    walk: '步行游览与拍照机位',
    inside: '参观时看什么',
    historyQuestion: '这个地方有什么历史？',
    photoQuestion: '怎么步行游览，在哪里拍照？',
    choices: '从花园出发，逛博物馆、老宅和古罗马遗址。',
    browse: '查看全部周边景点',
  },
};


export function getPlace(slug: string) {
  return places.find((place) => `nearby/${place.slug}` === slug);
}

export function placeMap(place: Place) {
  const query = [place.names.bg, place.address, 'Пловдив, България'].join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function placeDirections(place: Place, locale: Locale) {
  const p = place.coords;
  if (place.slug === 'rowing-canal' || place.slug === 'childrens-railway') {
    return {
      en: 'Head west from the garden. Use the pedestrian entrance shown on the map, or take a taxi to the destination to shorten the walk.',
      bg: 'Тръгнете на запад от градината. Използвайте пешеходния вход от картата или вземете такси, за да скъсите прехода.',
      zh: '从花园往西走，按地图找步行入口。想缩短步行距离，可以直接打车过去。',
    }[locale];
  }
  if (place.slug === 'maritsa-pedestrian-bridge') {
    return {
      en: 'Walk north from Central Square via the Main Street and Dzhumaya Square. Continue along Rayko Daskalov Street to the bridge’s south entrance.',
      bg: 'От Централния площад вървете на север по Главната през Джумаята. Продължете по ул. „Райко Даскалов“ до южния вход на моста.',
      zh: '从中央广场沿主步行街向北，经朱马亚广场后，沿赖科·达斯卡洛夫街走到步行桥南端。',
    }[locale];
  }
  if (place.slug === 'bunardzhik') {
    return {
      en: 'Head west from the garden to Ruski Boulevard, then look for the uphill park paths on the west side of the boulevard.',
      bg: 'От градината тръгнете на запад към бул. „Руски“, после потърсете алеите нагоре от западната страна на булеварда.',
      zh: '从花园向西走到鲁斯基大道，在大道西侧找上山的公园步道。',
    }[locale];
  }
  if (place.slug === 'nebet-tepe' || (p && p[0] >= 42.147 && p[1] >= 24.749 && p[1] < 24.756) || place.kind === 'art') {
    return {
      en: 'Walk north along the Main Street to Dzhumaya Square. From there take the uphill lanes into the Old Town. Allow extra time for cobbles.',
      bg: 'Вървете на север по Главната до площад „Джумаята“, после се изкачете по улиците на Стария град. Предвидете време за калдъръма.',
      zh: '沿主步行街向北走到朱马亚广场，再沿上坡小巷进入老城。石板路路段可以多留一点时间。',
    }[locale];
  }
  return copy[locale].directions;
}

export function placeAccess(place: Place, locale: Locale) {
  const { access } = copy[locale];
  switch (place.kind) {
    case 'old':
    case 'history':
    case 'museum':
    case 'art':
      return access.indoor;
    default:
      return access[place.kind];
  }
}

function createContent(place: Place, locale: Locale): TopicContent {
  const text = copy[locale];
  const detail = place.detail![locale];
  const name = place.names[locale];
  const access = placeAccess(place, locale);
  const guide = place.guide?.[locale];
  const labels = guideLabels[locale];
  return {
    title: text.title(name),
    description: detail,
    intro: detail,
    sections: [],
    faq: [...text.questions.map((question, index) => ({
      question,
      answer: [
        detail,
        placeDirections(place, locale),
        placeSchedule(place, locale)?.summary ?? access,
        `${name} · ${place.address}`,
        text.review,
      ][index],
    })), ...(guide ? [
      { question: labels.historyQuestion, answer: guide.history },
      { question: labels.photoQuestion, answer: guide.walk },
    ] : []), ...(guide?.extraFaq ? [guide.extraFaq] : []), ...(guide?.visitorFaq ?? [])],
  };
}

const directory: TopicDef = {
  slug: 'nearby',
  group: 'nearby',
  priority: 1,
  ...Object.fromEntries(locales.map((locale) => [locale, {
    title: copy[locale].labels[12],
    description: copy[locale].directory,
    intro: copy[locale].directory,
    sections: [],
    faq: [],
  }])),
};

export const nearbyTopics: TopicDef[] = [
  directory,
  ...places.filter((place) => place.detail).map((place): TopicDef => ({
    slug: `nearby/${place.slug}`,
    group: 'nearby',
    priority: 2,
    ...Object.fromEntries(locales.map((locale) => [locale, createContent(place, locale)])),
  })),
];
