import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { pageSeoData, type SeoPageKey } from '@/data/pageSeo';
import { breadcrumbJsonLd } from '@/lib/seo';
import type { Locale } from '@/types';

const officialCitations = [
  {
    name: {
      en: 'Unnao District Administration (NIC)',
      hi: 'उन्नाव जिला प्रशासन पोर्टल (NIC)',
    },
    href: 'https://unnao.nic.in/',
  },
  {
    name: {
      en: 'Government of Uttar Pradesh',
      hi: 'उत्तर प्रदेश सरकार आधिकारिक पोर्टल',
    },
    href: 'https://up.gov.in/',
  },
];

/**
 * Shared subpage SEO/AEO/GEO section:
 * renders BreadcrumbList + FAQPage JSON-LD along with verified highlights,
 * authoritative civic citations, internal links, and page-specific FAQs.
 */
export function PageSeoBlock({
  locale,
  pageKey,
}: {
  locale: Locale;
  pageKey: SeoPageKey;
}) {
  const hi = locale === 'hi';
  const entry = pageSeoData[pageKey];
  const homeLabel = hi ? 'होम' : 'Home';

  const breadcrumbSchema = breadcrumbJsonLd(locale, [
    [homeLabel, ''],
    [entry.label[locale], entry.path],
  ]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entry.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q[locale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a[locale],
      },
    })),
  };

  return (
    <section
      aria-labelledby={`${pageKey}-seo-heading`}
      className="border-t border-[#E8E2D8] bg-[#FFFDF8] py-12 sm:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, faqSchema]) }}
      />

      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Verified Highlights & Authoritative Citations */}
          <div className="lg:col-span-5">
            <h2
              id={`${pageKey}-seo-heading`}
              className="font-editorial text-2xl font-bold leading-tight text-[#151210] sm:text-3xl"
            >
              {entry.sectionHeading[locale]}
            </h2>
            <p className="mt-3 text-justify text-sm leading-relaxed text-[#4A433B] sm:text-[15px]">
              {entry.summary[locale]}
            </p>

            <div className="mt-5 rounded-2xl border border-[#E8DFD1] bg-[#FAF4EA] p-5">
              <h3 className="font-editorial text-lg font-bold text-[#151210]">
                {hi ? 'प्रमुख प्रमाणित बिंदु' : 'Key Verified Highlights'}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3E3730]">
                {entry.facts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--saffron)]" aria-hidden="true" />
                    <span>{fact[locale]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-[#E5DACB] pt-3.5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B5F54]">
                  {hi ? 'आधिकारिक संदर्भ एवं संबंधित पेज' : 'Official References & Related Pages'}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {officialCitations.map((cite) => (
                    <a
                      key={cite.href}
                      href={cite.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD3C3] bg-white px-3 py-1 text-xs font-semibold text-[#151210] transition-colors hover:border-[var(--saffron)] hover:text-[var(--saffron)]"
                    >
                      <span>{cite.name[locale]}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                  {entry.relatedLinks.map((rel) => (
                    <Link
                      key={rel.href}
                      href={`/${locale}${rel.href}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD3C3] bg-white px-3 py-1 text-xs font-semibold text-[var(--navy)] transition-colors hover:border-[var(--saffron)] hover:text-[var(--saffron)]"
                    >
                      <span>{rel.label[locale]}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Focused FAQ Cards */}
          <div className="grid gap-4 lg:col-span-7">
            {entry.faqs.map((item, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-[#E8E2D8] bg-[#FAF6EE]/70 p-5"
              >
                <h3 className="font-editorial text-lg font-bold leading-snug text-[#151210] sm:text-xl">
                  {item.q[locale]}
                </h3>
                <p className="mt-2 text-justify text-sm leading-relaxed text-[#4A433B]">
                  {item.a[locale]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
