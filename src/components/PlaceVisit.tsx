import { getPlace, guideLabels, nearbyCopy, placeAccess, placeDirections, placeManager, placeMap, placeSchedule } from '@/data/plovdiv';
import { visitorDetails } from '@/data/plovdiv-visit';
import type { Locale } from '@/data/topics';

export const placeVisitCopy = {
  en: {
    explore:'Explore', tips:'Visit tips', highlights:'Highlights', hours:'Opening hours', prices:'Tickets and prices', transport:'Transport', discovery:'History, architecture and culture', route:'Suggested walking route', etiquette:'Visitor information and etiquette', photo:'Photo spots', stay:'Where to stay', map:'Address and map', type:'Type of attraction', city:'City', entrance:'The main entrance is at', link:'Official opening hours and admission', ticket:'Venue tickets and programme', publicHours:'Choose daylight for a walk through the public space.', free:'The outdoor stop is free to see from the public route.', stadium:'The exposed stadium at Dzhumaya Square is free to view.', openVisit:'Use the venue’s published visitor schedule for the day of your visit.', quote:'Check the venue’s price list for your visit date and ticket category.', oldStay:'Choose the Old Town for nearby museums and galleries. Check the uphill cobbles and luggage drop-off before booking.', centralStay:'Stay near the Main Street or Central Square for an easy walk back to Tsar Simeon Garden. For a late event, choose a stay close to the venue or arrange the return ride in advance.', westStay:'Choose the west side of the centre to keep this outing short, or stay near Central Square for easier access to the Old Town on another day.', foot:'Follow the public paths around the stop and leave room for people passing.', shot:'Frame the entrance from an open public position, then take a closer shot of a feature described below.',
    kinds:{old:'Historic building or archaeological site',history:'History exhibition',museum:'Museum',art:'Art gallery',church:'Orthodox church',mosque:'Mosque',outdoor:'Outdoor sight',exterior:'Building exterior',ticket:'Scheduled attraction or event venue'},
  },
  bg: {
    explore:'Открийте мястото', tips:'Съвети за посещение', highlights:'Акценти', hours:'Работно време', prices:'Билети и цени', transport:'Транспорт', discovery:'История, архитектура и култура', route:'Препоръчителен пешеходен маршрут', etiquette:'Практически указания', photo:'Места за снимки', stay:'Къде да отседнете', map:'Адрес и карта', type:'Вид обект', city:'Град', entrance:'Основният вход е на', link:'Официално работно време и вход', ticket:'Билети и програма', publicHours:'Изберете светлата част на деня за разходка в общественото пространство.', free:'Разглеждането отвън от обществения маршрут е безплатно.', stadium:'Откритата част на стадиона при Джумаята се вижда безплатно.', openVisit:'Вижте обявения график на обекта за деня на посещението.', quote:'Вижте цените на обекта за датата и категорията билет.', oldStay:'Изберете Стария град за близост до музеи и галерии. Проверете наклонения калдъръм и достъпа за багаж преди резервация.', centralStay:'Отседнете около Главната или Централния площад за лесно връщане до градината. За късно събитие изберете място наблизо или предвидете транспорт.', westStay:'Западната част на центъра спестява път за тази разходка. Централният площад е удобен за посещение на Стария град в друг ден.', foot:'Следвайте обществените пътеки и оставете място за преминаване.', shot:'Снимайте входа от свободно обществено място, после потърсете близък кадър на някой от отличителните детайли.',
    kinds:{old:'Историческа сграда или археологически обект',history:'Историческа експозиция',museum:'Музей',art:'Галерия',church:'Православен храм',mosque:'Джамия',outdoor:'Обект на открито',exterior:'Сграда за разглеждане отвън',ticket:'Атракция с график или място за събития'},
  },
  zh: {
    explore:'探索景点', tips:'游览建议', highlights:'景区特色', hours:'开放时间', prices:'门票价格', transport:'交通方式', discovery:'发现魅力：历史、建筑与文化', route:'建议游览路线', etiquette:'游览须知', photo:'拍照机位', stay:'住宿建议', map:'交通指南与地图', type:'景点类型', city:'所在城市', entrance:'入口地址', link:'查看开放安排与参观信息', ticket:'查看票价与活动日程', publicHours:'公共空间适合白天步行游览。', free:'沿公共路线看外观或露天部分可免费参观。', stadium:'朱马亚广场的露天体育场遗址可免费观看。', openVisit:'按场馆发布的当日开放安排入场。', quote:'可在场馆价目表按到访日期和票种查看票价。', oldStay:'想连逛博物馆和美术馆，可住在老城内。带行李时先看看客房到下车点之间是否有上坡石板路。', centralStay:'住主步行街或中央广场一带，逛完周边步行就能回花园。若看晚场，选靠近场馆的住处或提前安排返程。', westStay:'想把这段路走短些，可住市中心西侧。第二天还要逛老城，住中央广场一带也方便。', foot:'沿公共通道走，为迎面游客和本地行人留出通行空间。', shot:'先在公共通道开阔一侧拍下入口全景，再找下文提到的特色细节取近景。',
    kinds:{old:'历史建筑或考古遗址',history:'历史专题展馆',museum:'博物馆',art:'美术馆',church:'东正教教堂',mosque:'清真寺',outdoor:'露天景点',exterior:'建筑外观',ticket:'按排期开放的景点或活动场馆'},
  },
};

export default function PlaceVisit({ slug, locale, intro }: { slug: string; locale: Locale; intro: string }) {
  const place = getPlace(slug);
  if (!place) return null;
  const t = placeVisitCopy[locale];
  const [info, management, address, , , reviews, map, mapReviews, votes, , source, credit] = nearbyCopy[locale].labels;
  const guide = place.guide?.[locale];
  const labels = guideLabels[locale];
  const manager = placeManager(place, locale);
  const visit = visitorDetails(place.slug, locale);
  const open = place.kind === 'outdoor' || place.kind === 'exterior' || place.slug === 'old-town';
  const western = ['rowing-canal', 'childrens-railway'].includes(place.slug);
  const uphill = place.coords && place.coords[0] >= 42.147 && place.coords[1] >= 24.749 && place.coords[1] < 24.756;
  const schedule = visit.hours ?? placeSchedule(place, locale)?.summary ?? (open ? t.publicHours : t.openVisit);
  const walking = guide?.walk ?? placeDirections(place, locale);
  const route = guide?.route ?? [placeDirections(place, locale), walking, place.detail?.[locale] ?? t.foot];
  const arrival = placeDirections(place, locale);
  const mapUrl = placeMap(place);
  const directionsUrl = new URL('https://www.google.com/maps/dir/');
  directionsUrl.search = new URLSearchParams({
    api: '1',
    origin: 'Цар Симеонова градина, Пловдив, България',
    destination: new URL(mapUrl).searchParams.get('query') ?? place.address,
    travelmode: 'walking',
  }).toString();
  const walkingLink = { en: 'Walking directions from the garden', bg: 'Пешеходен маршрут от градината', zh: '查看从花园出发的步行导航' }[locale];
  const ticketLink = visit.tickets ?? place.tickets ?? visit.official ?? place.source;
  const photoNotes = walking.trim().split(locale === 'zh' ? /。(?=.)/u : /(?<=[.!?])\s+(?=\p{Lu})/u)
    .filter(sentence => /photograph|photo|frame|shoot|сним|кадър|拍|取景|入镜/iu.test(sentence));
  return (
    <>
      {place.photo && (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.photo} alt={place.photoAlt?.[locale] ?? place.names[locale]} className="max-h-[30rem] w-full object-contain rounded-xl" />
          <figcaption className="text-sm"><a href={place.photoSource ?? place.source}>{place.photoCredit ?? credit}</a></figcaption>
        </figure>
      )}
      <section><h2>{t.explore}</h2><p>{intro}</p></section>
      <section className="rounded-xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
        <h2>{labels.about(place.names[locale])}</h2>
        {manager && <p>{labels.manager(manager)}</p>}
        {guide?.about && <p className="mt-2">{guide.about}</p>}
        {place.slug === 'lamartin-house' && <p>{labels.district}</p>}
        <p className="mt-2"><a href={place.source}>{source}</a></p>
      </section>
      <section><h2>{t.tips}</h2><p>{guide?.tip ?? placeAccess(place, locale)}</p></section>
      <section><h2>{t.highlights}</h2><p>{guide?.feature ?? guide?.history.split(locale === 'zh' ? /。(?=.)/u : /(?<=[.!?])\s+(?=\p{Lu})/u).at(-1) ?? intro}</p></section>
      <section>
        <h2>{info}</h2>
        <table className="w-full text-start">
          <tbody>
            <tr><th scope="row" className="text-start py-2">{t.type}</th><td>{t.kinds[place.kind]}</td></tr>
            <tr><th scope="row" className="text-start py-2">{t.city}</th><td>{locale === 'zh' ? '普罗夫迪夫' : locale === 'bg' ? 'Пловдив' : 'Plovdiv'}</td></tr>
            <tr><th scope="row" className="text-start py-2">{address}</th><td>{place.address}</td></tr>
            <tr><th scope="row" className="text-start py-2">{t.hours}</th><td>{schedule}</td></tr>
            {guide?.feature && <tr><th scope="row" className="text-start py-2">{t.highlights}</th><td>{guide.feature}</td></tr>}
            {manager && <tr><th scope="row" className="text-start py-2">{management}</th><td>{manager}</td></tr>}
          </tbody>
        </table>
      </section>
      <section id="opening-hours"><h2>{t.hours}</h2><p>{schedule}</p><p><a href={visit.official ?? place.tickets ?? place.source}>{t.link}</a></p></section>
      <section>
        <h2>{t.prices}</h2>
        <p>{place.slug === 'roman-stadium' ? t.stadium : open ? t.free : ''}{(place.slug === 'roman-stadium' || open) && visit.price ? ' ' : ''}{visit.price || (open ? '' : t.quote)}</p>
        {!open && <p><a href={ticketLink}>{t.ticket}</a></p>}
      </section>
      <section><h2>{t.transport}</h2><p>{arrival}</p><p><a href={directionsUrl.href}>{walkingLink}</a></p></section>
      <section><h2>{t.discovery}</h2><p>{guide?.history ?? intro}</p></section>
      <section><h2>{t.route}</h2><ol className="list-decimal pl-5">{route.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <section><h2>{t.etiquette}</h2><p>{open ? t.foot : placeAccess(place, locale)}</p></section>
      <section><h2>{t.photo}</h2><p>{photoNotes.length ? photoNotes.join(locale === 'zh' ? '。' : ' ') : t.shot}</p></section>
      <section><h2>{t.stay}</h2><p>{western ? t.westStay : uphill ? t.oldStay : t.centralStay}</p></section>
      <section id="visitor-reviews">
        <h2>{reviews}</h2>
        {place.rating && <p><a href={place.source}>{votes}</a>{' · '}{place.rating[0]}/5 ({place.rating[1]}) · <time dateTime="2026-12-04">2026-12-04</time></p>}
        <p>{nearbyCopy[locale].review} <a href={mapUrl}>{mapReviews}</a></p>
      </section>
      <section><h2>{t.map}</h2><p>{t.entrance} · {place.address}</p><p><a href={mapUrl}>{map}</a></p></section>
    </>
  );
}
