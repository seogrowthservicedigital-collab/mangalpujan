import PageHeader from '@/components/PageHeader';
import { SITE_INFO } from '@/lib/data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact Pandit Lokesh Shukl Ujjain',
  description:
    'पंडित लोकेश शुक्ल उज्जैन से संपर्क करें – 01 Akhand Mahakal Colony, Jaisinghpura, Ujjain. Phone: 91-7067355964, Email: mangalpujan01@gmail.com',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="संपर्क करें"
        subtitle="पूजन मार्गदर्शन, शुभ मुहूर्त एवं नि:शुल्क जन्म कुंडली परामर्श हेतु संपर्क करें"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div className="contact-info-stack">
              <div className="contact-block">
                <h3>Working Address</h3>
                <p>01, Akhand Mahakal Colony, Jaisinghpura, Ujjain (M.P.)</p>
              </div>

              <div className="contact-block">
                <h3>Home Address</h3>
                <p>
                  7/2, Laxmipura,
                  <br />
                  Bijana, Moman Badodiya, Shajapur, (M.P.)
                </p>
              </div>

              <div className="contact-block">
                <h3>Phone</h3>
                <p>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneFooter}</a>
                </p>
              </div>

              <div className="contact-block">
                <h3>Email</h3>
                <p>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </p>
              </div>

              <div className="btn-group" style={{ marginTop: '6px' }}>
                <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                  Call Now
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="map-embed-wrap">
              <iframe
                title="Akhand Mahakal Colony Jaisinghpura Ujjain Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={SITE_INFO.mapEmbedUrl}
              />
            </div>
          </div>

          <div className="qr-center-box">
            <h3 style={{ color: 'var(--maroon)' }}>Pay Here</h3>
            <img
              src={SITE_INFO.qrImage}
              alt="Pay Here QR Code - Pandit Lokesh Shukl"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
