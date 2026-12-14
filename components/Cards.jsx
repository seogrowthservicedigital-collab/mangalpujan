import Link from 'next/link';
import { SITE_INFO } from '@/lib/data';

export function AnushthanCards({ items }) {
  return (
    <div className="cards-grid-300">
      {items.map((item) => (
        <article key={item.id} className="asym-card">
          <div className="asym-card-img">
            <img src={item.image} alt={item.alt} loading="lazy" />
          </div>
          <div className="asym-card-body">
            <h3>{item.nameHi}</h3>
            <p className="card-en-sub">{item.nameEn}</p>
            <p className="card-desc-2line">{item.shortDesc}</p>
            <div className="card-btn-row">
              <Link href={`/anushthan#${item.id}`} className="btn btn-outline">
                Read More
              </Link>
              <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                Call Now
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function DarshanCards({ places }) {
  return (
    <div className="darshan-grid">
      {places.map((place) => (
        <article key={place.id} className="darshan-card">
          <img src={place.image} alt={place.alt} loading="lazy" />
          <div className="darshan-caption-overlay">
            <h3>{place.name}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}
