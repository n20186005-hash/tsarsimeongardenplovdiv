import { visitorDetails } from '@/data/plovdiv-visit';
import PlaceVisit, { placeVisitCopy } from '@/components/PlaceVisit';
import { getPlace, nearbyCopy, placeMap, placeSchedule, placeAccess } from '@/data/plovdiv';
import { siteConfig } from '@/config';
import { relatedTopics, type Locale, type TopicContent, type TopicGroup } from '@/data/topics';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const HOME_LABEL: Record<string, string> = {
  bg: 'Начало',
  en: 'Home',
  zh: '首页',
};

const GROUP_TITLE: Record<TopicGroup, Record<string, string>> = {
  park: { bg: 'Полезно за парка', en: 'Park essentials', zh: '公园实用' },
  food: { bg: 'Храна и кафе', en: 'Food & coffee', zh: '餐饮咖啡' },
  nearby: { bg: 'Забележителности наблизо', en: 'Nearby sights', zh: '周边景点' },
  routes: { bg: 'Маршрути', en: 'Itineraries', zh: '行程路线' },
  history: { bg: 'История и култура', en: 'History & culture', zh: '历史文化' },
};

type Props = {
  locale: string;
  slug: string;
  content: TopicContent;
};

export default function TopicPage({ locale, slug, content }: Props) {
  const base = siteConfig.baseUrl;
  const url = `${base}/${locale}/${slug}`;
  const place = getPlace(slug);
  const language = locale as Locale;
  const visit = place && visitorDetails(place.slug, language);
  const hours = place && (visit?.hours ?? placeSchedule(place, language)?.summary);
  const guide = place?.guide?.[language];
  const translations = {
    en: { price: 'How much is admission?', hours: 'What time can I visit?', route: 'Where should I walk once I arrive?', tips: 'What should I know before entering?', outside: 'What makes the site distinctive?', review: 'Read visitor reviews' },
    bg: { price: 'Колко струва входът?', hours: 'В колко часа мога да посетя обекта?', route: 'Откъде да мина след пристигане?', tips: 'Какво да знам преди посещението?', outside: 'С какво се отличава обектът?', review: 'Прочетете отзиви' },
    zh: { price: '参观门票多少钱？', hours: '什么时间可入场？', route: '到了景点之后怎么走？', tips: '到访时有哪些参观礼仪？', outside: '这个景点有什么特色？', review: '查看游客评价' },
  };
  const t = translations[language];
  const openStop = place && (['outdoor', 'exterior'].includes(place.kind) || place.slug === 'old-town');
  const visitWhen = hours ?? (openStop ? {
    en: 'Visit in daylight to see the approach and the details clearly.',
    bg: 'Посетете мястото по светло, за да виждате ясно подхода и детайлите.',
    zh: '选白天到访，入口路况和建筑细节都更容易看清。',
  }[language] : undefined);
  const extra = [
    ...(visit?.price ? [{ question: t.price, answer: visit.price }] : []),
    ...(visitWhen ? [{ question: t.hours, answer: visitWhen }] : []),
    ...(guide && place && !place.detail ? [
      { question: t.route, answer: guide.walk },
      { question: t.tips, answer: placeAccess(place, language) },
      { question: t.outside, answer: guide.history },
    ] : []),
  ];
  const faq = [...content.faq, ...extra.filter(f => !content.faq.some(old => old.question === f.question))];
  const placeId = `${base}/bg/${slug}#attraction`;
  const homeUrl = `${base}/${locale}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: content.title,
        description: content.description,
        inLanguage: locale === 'bg' ? 'bg-BG' : locale === 'zh' ? 'zh-CN' : 'en',
        about: { '@id': place ? placeId : `${base}/#attraction` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: HOME_LABEL[locale] ?? 'Home',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: content.title,
            item: url,
          },
        ],
      },
      ...(place ? [{
        '@type': 'TouristAttraction',
        '@id': placeId,
        name: place.names[language],
        address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Plovdiv', addressCountry: 'BG' },
        hasMap: placeMap(place),
        ...(place.coords ? { geo: { '@type': 'GeoCoordinates', latitude: place.coords[0], longitude: place.coords[1] } } : {}),
        ...(place.photo ? { image: `${base}${place.photo}` } : {}),
      }] : []),
      ...(faq.length ? [{
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }] : []),
    ],
  };

  const northernStops = ['nearby/nebet-tepe', 'nearby/maritsa-pedestrian-bridge', 'nearby/bunardzhik'];
  const northernWalk = {
    en: ['Walk from the garden to the Old Town, the Maritsa and Bunardzhik', 'Start at Tsar Simeon Garden and walk north to Dzhumaya Square. Climb through the Old Town to Nebet Tepe, then descend via Kapana to Rayko Daskalov Street and the south end of the pedestrian bridge. Return to the south bank after crossing, follow the riverside west and turn inland at Ruski Boulevard for Bunardzhik.'],
    bg: ['Пеша от градината до Стария град, Марица и Бунарджика', 'От Цар Симеоновата градина вървете на север до Джумаята. Изкачете се през Стария град до Небет тепе, после слезте през Капана към ул. „Райко Даскалов“ и южния вход на Пешеходния мост. След преминаването се върнете на южния бряг, продължете на запад край реката и завийте по бул. „Руски“ към Бунарджика.'],
    zh: ['从花园步行到老城、马里查河和布纳尔吉克山', '从沙皇西美昂花园向北走到朱马亚广场，穿过老城上内贝特山，再经卡帕纳街区下坡，沿赖科·达斯卡洛夫街到步行桥南端。过桥后折返南岸，沿河向西走，再从鲁斯基大道转入市区，前往布纳尔吉克山。'],
  }[language];
  const related = relatedTopics(slug, locale);

  return (
    <>
      <Header />
      <main>
        <article className="mx-auto max-w-4xl px-5 py-12 space-y-8 [&_h1]:text-4xl [&_h2]:text-2xl [&_h2]:mb-3 [&_a]:underline">
          <header>
            <h1>{place?.names[language] ?? content.title}</h1>
            {place?.guide?.[language]?.feature && <p>{place.guide[language].feature}</p>}
            {place && <p>{placeVisitCopy[language].kinds[place.kind]} · {place.address}</p>}
            {place && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {place.rating ? <span>{nearbyCopy[language].labels[8]} · {place.rating[0]}/5 ({place.rating[1]})</span> : <a href="#visitor-reviews">{t.review}</a>}
                {hours ? <span>{hours}</span> : <a href="#opening-hours">{translations[language].hours}</a>}
                <a href={placeMap(place)}>{nearbyCopy[language].labels[6]}</a>
              </div>
            )}
          </header>

          {place ? <PlaceVisit slug={slug} locale={language} intro={content.intro} /> : <p>{content.intro}</p>}

          {(slug === 'nearby' || northernStops.includes(slug)) && (
            <section>
              <h2>{northernWalk[0]}</h2>
              <p>{northernWalk[1]}</p>
              <ol className="mt-3 list-decimal pl-5">
                {northernStops.map((stop) => {
                  const name = getPlace(stop)?.names[language];
                  return name && (
                    <li key={stop}>{stop === slug ? name : <a href={`/${locale}/${stop}`}>{name}</a>}</li>
                  );
                })}
              </ol>
            </section>
          )}

          {content.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}

          {faq.length > 0 && (
            <section>
              <h2>
                {locale === 'bg'
                  ? 'Често задавани въпроси'
                  : locale === 'zh'
                    ? '常见问题'
                    : 'Frequently asked questions'}
              </h2>
              {faq.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </section>
          )}

          {related.length > 0 && (
            <section>
              <h2>{GROUP_TITLE[related[0].group]?.[locale] ?? ''}</h2>
              <ul>
                {related.map((t) => (
                  <li key={t.slug}>
                    <a href={`/${locale}/${t.slug}`}>
                      {t[locale as 'bg' | 'en' | 'zh']?.title ?? t.slug}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
