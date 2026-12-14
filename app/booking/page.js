import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import BookingForm from '@/components/BookingForm';
import { SITE_INFO } from '@/lib/data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Online Puja Booking Ujjain',
  description:
    'उज्जैन में मंगल भात पूजा, कालसर्प दोष, महामृत्युंजय जाप, रुद्राभिषेक, नवग्रह जाप व अन्य अनुष्ठानों की ऑनलाइन बुकिंग करें।',
  path: '/booking',
});

export default function BookingPage() {
  return (
    <>
      <PageHeader
        title="पूजन बुकिंग"
        subtitle="नीचे विवरण भरें और WhatsApp पर तुरंत बुकिंग संदेश भेजें"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="two-col" style={{ alignItems: 'start' }}>
            <Suspense
              fallback={<div className="booking-form-card">फॉर्म लोड हो रहा है...</div>}
            >
              <BookingForm />
            </Suspense>

            <aside className="booking-info-panel">
              <div>
                <h2 style={{ color: 'var(--maroon)', fontSize: '1.45rem', marginBottom: '6px' }}>
                  सीधे संपर्क करें
                </h2>
                <p>
                  <a
                    href={SITE_INFO.phoneHref}
                    style={{ color: 'var(--saffron)', fontWeight: 700, fontSize: '1.2rem' }}
                  >
                    {SITE_INFO.phoneFooter}
                  </a>
                </p>
              </div>

              <div>
                <h3 style={{ color: 'var(--maroon)', marginBottom: '8px' }}>Pay Here</h3>
                <img
                  src={SITE_INFO.qrImage}
                  alt="Pay Here QR Code - Pandit Lokesh Shukl"
                  loading="lazy"
                />
              </div>

              <div className="note-box" style={{ margin: 0 }}>
                फॉर्म भरने पर WhatsApp खुलेगा, बस Send दबाएँ।
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
