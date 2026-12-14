import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ScrollProgress from '@/components/ScrollProgress';
import { ABOUT_CONTENT, ANUSHTHAN_LIST, SITE_INFO } from '@/lib/data';

const defaultTitle = 'Pandit Lokesh Shukl | Mangal Bhat Pujan Ujjain';
const defaultDescription =
  'उज्जैन में पंडित लोकेश शुक्ल द्वारा मंगल भात पूजन, कालसर्प दोष निवारण, महामृत्युंजय जाप, रुद्राभिषेक, नवग्रह शांति एवं नि:शुल्क जन्म कुंडली परामर्श।';

export const metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: {
    default: defaultTitle,
    template: '%s | Pandit Lokesh Shukl',
  },
  description: defaultDescription,
  keywords: [
    'Mangal Bhat Puja Ujjain',
    'Mangalnath Mandir Bhat Puja',
    'Kalsarp Dosh Puja Ujjain',
    'Pandit Lokesh Shukl',
    'Pandit in Ujjain',
    'Rudrabhishek Puja Ujjain',
    'Mahamrityunjay Jaap Ujjain',
    'Navgrah Shanti Puja',
    'Online Puja Booking Ujjain',
    'मंगल भात पूजन उज्जैन',
    'कालसर्प दोष निवारण उज्जैन',
  ],
  authors: [{ name: SITE_INFO.brandEnglish }],
  creator: SITE_INFO.brandEnglish,
  publisher: SITE_INFO.brandEnglish,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    url: SITE_INFO.siteUrl,
    siteName: `${SITE_INFO.brandEnglish} – ${SITE_INFO.tagline}`,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [SITE_INFO.ogImage],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: `${SITE_INFO.brandEnglish} – ${SITE_INFO.tagline}`,
  alternateName: SITE_INFO.brandHindi,
  description: defaultDescription,
  url: SITE_INFO.siteUrl,
  image: ABOUT_CONTENT.panditImage,
  telephone: `+${SITE_INFO.whatsappNumber}`,
  email: SITE_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '01, Akhand Mahakal Colony, Jaisinghpura',
    addressLocality: 'Ujjain',
    addressRegion: 'MP',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Ujjain',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Vedic Anushthan & Puja Services',
    itemListElement: ANUSHTHAN_LIST.map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${item.nameEn} (${item.nameHi})`,
        description: item.shortDesc,
        url: `${SITE_INFO.siteUrl}/anushthan#${item.id}`,
      },
    })),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          मुख्य सामग्री पर जाएं
        </a>
        <Navbar />
        <ScrollProgress />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
