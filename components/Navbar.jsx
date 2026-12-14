'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_INFO } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-mark">
          <span className="brand-om" aria-hidden="true">
            ॐ
          </span>
          <span className="brand-name">{SITE_INFO.brandHindi}</span>
        </Link>

        <nav aria-label="Main Navigation">
          <ul className="nav-desktop">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={SITE_INFO.floatingCallHref}
          className="btn btn-saffron header-call-btn"
        >
          📞 {SITE_INFO.phoneDisplay}
        </a>

        <button
          type="button"
          className="hamburger-btn"
          aria-label={menuOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-dropdown">
          <nav aria-label="Mobile Navigation">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={SITE_INFO.floatingCallHref}
            className="btn btn-saffron"
            style={{ width: '100%' }}
          >
            📞 {SITE_INFO.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
