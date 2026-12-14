import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import Lightbox from '@/components/Lightbox';
import { DarshanCards } from '@/components/Cards';
import { GALLERY_PHOTOS, IMG_BASE, PUJAN_VIDEOS, UJJAIN_DARSHAN } from '@/lib/data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Puja Photo & Video Gallery – Ujjain Darshan',
  description:
    'पंडित लोकेश शुक्ल उज्जैन – वैदिक पूजन फोटो गैलरी, पूजन वीडियो एवं उज्जैन दर्शन (महाकालेश्वर, हरसिद्धि माता, मंगलनाथ, काल भैरव, गढ़कालिका, चिंतामण गणेश)।',
  path: '/gallery',
  image: `${IMG_BASE}p1.jpg`,
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="फोटो एवं वीडियो गैलरी"
        subtitle="उज्जैन के पावन अनुष्ठानों की झलकियाँ एवं तीर्थ दर्शन"
      />

      {/* Photos with Lightbox */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-head">
            <h2>पूजन फोटो गैलरी</h2>
            <SectionDivider />
            <p>बड़े आकार में देखने के लिए किसी भी फोटो पर क्लिक करें</p>
          </div>

          <Lightbox photos={GALLERY_PHOTOS} />
        </div>
      </section>

      {/* Pujan Video (Alt BG, 9:16 Vertical Cards) */}
      <section id="videos" className="section section-paper">
        <div className="container">
          <div className="section-head">
            <h2>पूजन वीडियो</h2>
            <SectionDivider />
          </div>

          <div className="video-grid">
            {PUJAN_VIDEOS.map((vid) => (
              <div key={vid.id} className="video-card">
                <video controls preload="none" playsInline src={vid.src} />
                <div className="video-card-title">{vid.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ujjain Darshan */}
      <section id="darshan" className="section section-ivory">
        <div className="container">
          <div className="section-head">
            <h2>उज्जैन दर्शन</h2>
            <SectionDivider />
          </div>

          <DarshanCards places={UJJAIN_DARSHAN} />
        </div>
      </section>
    </>
  );
}
