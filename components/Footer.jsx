import Link from 'next/link';
import { FOOTER_ANUSHTHAN_LINKS, NAV_LINKS, SITE_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Contact Us */}
          <div className="footer-col">
            <h3>
              <Link href="/">Contact Us</Link>
            </h3>
            <p>
              <Link href="/">{SITE_INFO.workingAddress}</Link>
            </p>
            <p>
              <Link href="/">
                {SITE_INFO.homeAddressLine1}
                <br />
                {SITE_INFO.homeAddressLine2}
              </Link>
            </p>
            <p>
              <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            </p>
            <p>
              <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneFooter}</a>
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Anushthan */}
          <div className="footer-col">
            <h3>Anushthan</h3>
            <ul>
              {FOOTER_ANUSHTHAN_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Pay Here */}
          <div className="footer-col">
            <h3>Pay Here</h3>
            <div className="footer-qr-box">
              <img
                src={SITE_INFO.qrImage}
                alt="Pay Here QR Code - Pandit Lokesh Shukl"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="footer-bottom">{SITE_INFO.copyright}</div>
      </div>
    </footer>
  );
}
