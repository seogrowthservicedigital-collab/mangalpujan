import { SITE_INFO } from '@/lib/data';

export default function FloatingButtons() {
  return (
    <div className="floating-buttons" aria-label="त्वरित संपर्क">
      <a
        href={SITE_INFO.floatingCallHref}
        className="floating-btn"
        aria-label={`Call ${SITE_INFO.phoneDisplay}`}
        title={`Call ${SITE_INFO.phoneDisplay}`}
      >
        <img src={SITE_INFO.callIcon} alt="Call Pandit Lokesh Shukl" loading="lazy" />
      </a>
      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn"
        aria-label="WhatsApp par sampark karein"
        title="WhatsApp"
      >
        <img src={SITE_INFO.whatsappIcon} alt="WhatsApp Pandit Lokesh Shukl" loading="lazy" />
      </a>
    </div>
  );
}
