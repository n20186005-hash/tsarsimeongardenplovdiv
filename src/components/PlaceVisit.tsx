import { getPlace, guideLabels, nearbyCopy, placeAccess, placeDirections, placeManager, placeMap, placeSchedule } from '@/data/plovdiv';
import type { Locale } from '@/data/topics';

export default function PlaceVisit({ slug, locale }: { slug: string; locale: Locale }) {
  const place = getPlace(slug);
  if (!place) return null;
  const text = nearbyCopy[locale];
  const [info, management, address, hours, directions, reviews, map, mapReviews, votes, , source, credit] = text.labels;
  const manager = placeManager(place, locale);
  const schedule = placeSchedule(place, locale);
  const mapUrl = placeMap(place);
  const labels = guideLabels[locale];
  const guide = place.guide?.[locale];
  const name = place.names[locale];

  return (
    <>
      {place.photo && (
        <figure>
          {/* Use the local photo directly on both Next.js and the production host. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.photo} alt={place.photoAlt?.[locale] ?? place.names[locale]} className="max-h-[30rem] w-full object-contain rounded-xl" />
          <figcaption className="text-sm"><a href={place.photoSource ?? place.source}>{place.photoCredit ?? credit}</a></figcaption>
        </figure>
      )}
      {guide && (
        <section className="rounded-xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <h2>{labels.about(name)}</h2>
          <p>{manager ? labels.manager(manager) : labels.district}</p>
          <p className="mt-3">{guide.history}</p>
          <p className="mt-2"><a href={place.source}>{source}</a></p>
        </section>
      )}
      <section>
        <h2>{info}</h2>
        <dl className="grid gap-3">
          {manager && <div><dt className="font-semibold">{management}</dt><dd>{manager}</dd></div>}
          <div><dt className="font-semibold">{address}</dt><dd>{place.address}</dd></div>
          <div><dt className="font-semibold">{hours}</dt><dd>{schedule?.summary ?? placeAccess(place, locale)}{place.tickets && schedule && <><br /><a href={place.tickets}>{schedule.tickets}</a></>}</dd></div>
        </dl>
        <p><a href={place.source}>{source}</a></p>
      </section>
      {guide && (
        <section>
          <h2>{labels.inside}</h2>
          <p>{place.detail?.[locale]}</p>
          <h2 className="mt-6">{labels.walk}</h2>
          <p>{guide.walk}</p>
        </section>
      )}
      <section>
        <h2>{directions}</h2>
        <ol className="list-decimal pl-5">
          <li>{placeDirections(place, locale)}</li>
          <li>{text.labels[13]} · {place.address}</li>
        </ol>
        <p><a href={mapUrl}>{map}</a></p>
      </section>
      <section>
        <h2>{reviews}</h2>
        {place.rating && (
          <p>
            <a href={place.source}>{votes}</a>
            {' · '}{place.rating[0]}/5 ({place.rating[1]}) · <time dateTime="2026-12-04">2026-12-04</time>
          </p>
        )}
        <p>{text.review} <a href={mapUrl}>{mapReviews}</a></p>
      </section>
    </>
  );
}
