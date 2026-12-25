import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import type { Locale } from '@/types';
import { LanguageProvider } from '@/lib/languageContext';
import { LocaleDocumentLanguage } from '@/components/layout/LocaleDocumentLanguage';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AssistantWidget } from '@/components/layout/AssistantWidget';
import { LineSplitScrollManager } from '@/components/layout/LineSplitScrollManager';
import { ScrollProgress } from '@/components/story/motion';
import { getDictionary } from '@/data/translations';
import { OG_IMAGE, SITE_URL } from '@/lib/site';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'hi' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'hi') {
    return {};
  }
  const dict = getDictionary(locale as Locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.siteTitle,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.meta.siteDescription,
    keywords: dict.meta.keywords.split(',').map((s) => s.trim()),
    authors: [{ name: `${dict.brand.name} Public Office` }],
    creator: dict.brand.name,
    publisher: `${dict.brand.name} Public Office`,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        hi: '/hi',
        'x-default': '/en',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      alternateLocale: locale === 'hi' ? 'en_US' : 'hi_IN',
      url: `${SITE_URL}/${locale}`,
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      siteName: `${dict.brand.name} Official`,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${dict.brand.name} - Bhagwant Nagar`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      creator: '@Ashish4Shuka',
      images: [OG_IMAGE],
    },
    manifest: '/manifest.webmanifest',
    appleWebApp: {
      capable: true,
      title: dict.brand.name,
      statusBarStyle: 'default',
    },
    icons: {
      icon: [
        { url: '/favicon.ico?v=2', sizes: 'any' },
        { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [
        { url: '/icons/apple-touch-icon.png?v=2', type: 'image/png', sizes: '180x180' },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'hi') {
    notFound();
  }

  const validLocale = locale as Locale;
  const dict = getDictionary(validLocale);

  const pageUrl = `${SITE_URL}/${validLocale}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: dict.brand.name,
        alternateName: validLocale === 'hi' ? ['रिंकू', 'आशीष शुक्ला रिंकू'] : ['Rinku', 'Ashish Shukla Rinku'],
        description: dict.meta.siteDescription,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        image: `${SITE_URL}${OG_IMAGE}`,
        jobTitle:
          validLocale === 'hi'
            ? 'अध्यक्ष, नगर पंचायत भगवंतनगर'
            : 'Chairman, Bhagwantnagar Nagar Panchayat',
        birthDate: '1980-02-26',
        nationality: 'IN',
        homeLocation: {
          '@type': 'Place',
          name: 'Bhagwantnagar, Unnao, Uttar Pradesh, India',
        },
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'R. R. B. N. Inter College, Bhagwant Nagar, Unnao',
        },
        affiliation: {
          '@type': 'Organization',
          name: validLocale === 'hi' ? 'भारतीय जनता पार्टी' : 'Bharatiya Janata Party',
        },
        worksFor: { '@id': `${SITE_URL}/#nagar-panchayat` },
        knowsAbout:
          validLocale === 'hi'
            ? ['जनसेवा', 'ग्रामीण विकास', 'स्वच्छता', 'सड़क एवं जल निकासी', 'स्वास्थ्य सुविधाएँ']
            : ['Public service', 'Rural development', 'Sanitation', 'Roads and drainage', 'Healthcare access'],
        sameAs: [
          'https://www.facebook.com/ashish4unnaao',
          'https://www.instagram.com/ashish4unnao/',
          'https://x.com/Ashish4Shuka',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bhagwant Nagar',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'GovernmentOrganization',
        '@id': `${SITE_URL}/#nagar-panchayat`,
        name: validLocale === 'hi' ? 'नगर पंचायत भगवंतनगर' : 'Bhagwantnagar Nagar Panchayat',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bhagwant Nagar',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
        areaServed: { '@type': 'AdministrativeArea', name: 'Bhagwant Nagar, Unnao, Uttar Pradesh' },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: pageUrl,
        name: dict.meta.siteTitle,
        inLanguage: validLocale === 'hi' ? 'hi-IN' : 'en-IN',
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${dict.brand.name} Official`,
        inLanguage: validLocale === 'hi' ? 'hi-IN' : 'en-IN',
        about: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <LanguageProvider locale={validLocale}>
      <LocaleDocumentLanguage locale={validLocale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <LineSplitScrollManager />
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <AssistantWidget />
    </LanguageProvider>
  );
}
