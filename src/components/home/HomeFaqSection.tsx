'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/languageContext';

const faqItems = [
  {
    q: {
      en: 'Who is Ashish Shukla ("Rinku")?',
      hi: 'आशीष शुक्ला ("रिंकू") कौन हैं?',
    },
    a: {
      en: 'Ashish Shukla, widely known as Rinku, is the Chairman of Bhagwantnagar Nagar Panchayat in Unnao district, Uttar Pradesh. Born on 26 February 1980 and educated at R. R. B. N. Inter College, Bhagwantnagar, he has been active in grassroots public service and rural-civic outreach since 2000.',
      hi: 'आशीष शुक्ला, जिन्हें जनसामान्य में "रिंकू" के नाम से जाना जाता है, उत्तर प्रदेश के उन्नाव जिले में नगर पंचायत भगवंतनगर के अध्यक्ष हैं। 26 फरवरी 1980 को जन्मे और आर. आर. बी. एन. इंटर कॉलेज, भगवंतनगर से शिक्षित आशीष शुक्ला वर्ष 2000 से जमीनी जनसेवा व जनसंपर्क में सक्रिय हैं।',
    },
  },
  {
    q: {
      en: 'What are the key civic priorities in Bhagwantnagar Nagar Panchayat?',
      hi: 'नगर पंचायत भगवंतनगर में प्रमुख विकास प्राथमिकताएं क्या हैं?',
    },
    a: {
      en: 'The civic agenda focuses on everyday municipal essentials across all wards: clean interlocking streets and connecting roads, regular drainage and sanitation drives, reliable LED streetlights, safe drinking water access, and timely public assistance for residents.',
      hi: 'नगर पंचायत भगवंतनगर में विकास कार्यों का केंद्र बिंदु प्रत्येक वार्ड की मूलभूत नागरिक सुविधाएं हैं — सुगम सड़कें व इंटरलॉकिंग गलियां, नियमित सफाई एवं जल निकासी, एलईडी स्ट्रीट लाइट, पेयजल व्यवस्था और जरूरतमंद परिवारों तक त्वरित जनसहयोग।',
    },
  },
  {
    q: {
      en: 'How can citizens submit a grievance or connect with the public office?',
      hi: 'नागरिक अपनी समस्या या सुझाव कार्यालय तक कैसे पहुँचा सकते हैं?',
    },
    a: {
      en: 'Residents can share civic concerns, event invitations, or community requests through the online Contact page, email ashishshuklaoffice@gmail.com directly, or meet during regular ward visits and public dialogue forums in Bhagwantnagar.',
      hi: 'नागरिक वेबसाइट के संपर्क पेज के माध्यम से अपनी बात भेज सकते हैं, सीधे ashishshuklaoffice@gmail.com पर ईमेल कर सकते हैं अथवा भगवंतनगर में नियमित वार्ड भ्रमण एवं जनसुनवाई संवाद के दौरान प्रत्यक्ष भेंट कर सकते हैं।',
    },
  },
  {
    q: {
      en: 'What approach guides his leadership and community outreach?',
      hi: 'उनकी कार्यशैली और जनसंपर्क का मूल आधार क्या है?',
    },
    a: {
      en: 'His field-first approach emphasizes visiting neighborhoods personally rather than relying only on files — seeing each issue on site, coordinating with responsible municipal departments, and following up until basic public services reach every household.',
      hi: 'उनकी कार्यशैली का आधार केवल कागज़ों तक सीमित न रहकर स्वयं क्षेत्र में उतरकर समस्या देखना, संबंधित विभागों के साथ समन्वय करना और समाधान पूरा होने तक नियमित निगरानी रखना है।',
    },
  },
];

const keyFacts = [
  {
    en: 'Role: Chairman, Bhagwantnagar Nagar Panchayat (Unnao, Uttar Pradesh)',
    hi: 'दायित्व: अध्यक्ष, नगर पंचायत भगवंतनगर (उन्नाव, उत्तर प्रदेश)',
  },
  {
    en: 'Education: Intermediate, R. R. B. N. Inter College, Bhagwantnagar',
    hi: 'शिक्षा: इंटरमीडिएट, आर. आर. बी. एन. इंटर कॉलेज, भगवंतनगर',
  },
  {
    en: 'Focus Areas: Sanitation, drainage, interlocking roads, streetlights, and Jan Sunwai',
    hi: 'प्राथमिक क्षेत्र: स्वच्छता, जल निकासी, सड़क निर्माण, स्ट्रीट लाइट एवं जनसुनवाई',
  },
  {
    en: 'Direct Office Email: ashishshuklaoffice@gmail.com',
    hi: 'आधिकारिक ईमेल: ashishshuklaoffice@gmail.com',
  },
];

const officialSources = [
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

/** Concise AEO/GEO-friendly FAQ, verified profile facts, and authoritative civic references. */
export function HomeFaqSection() {
  const { locale, t, getHref } = useLanguage();
  const hi = locale === 'hi';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: t(item.q),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(item.a),
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad border-t border-[#E8E2D8] bg-[#FFFDF8]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Summary & Verifiable Facts + Authoritative Citations */}
          <div className="lg:col-span-5">
            <h2
              id="faq-heading"
              className="ed-h2"
            >
              {hi ? (
                <>
                  जनसंपर्क एवं <span className="text-[var(--saffron)]">प्रमुख प्रश्न</span>
                </>
              ) : (
                <>
                  Public Profile &amp; <span className="text-[var(--saffron)]">Key Answers</span>
                </>
              )}
            </h2>

            <p className="ed-body mt-4 text-[#4A433B]">
              {hi
                ? 'आशीष शुक्ला ("रिंकू"), नगर पंचायत भगवंतनगर की नागरिक सेवाओं, विकास पहलों और जनसंवाद प्रक्रिया से जुड़ी संक्षिप्त व प्रमाणिक जानकारी।'
                : 'Clear overview of Ashish Shukla ("Rinku"), municipal governance in Bhagwantnagar Nagar Panchayat, citizen outreach, and priority civic initiatives in Unnao.'}
            </p>

            <div className="mt-6 rounded-2xl border border-[#E8DFD1] bg-[#FAF4EA] p-5 sm:p-6">
              <h3 className="font-editorial text-xl font-bold text-[#151210]">
                {hi ? 'संक्षिप्त आधिकारिक विवरण' : 'Verified Public Overview'}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#3E3730]">
                {keyFacts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--saffron)]" aria-hidden="true" />
                    <span>{t(fact)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[#E5DACB] pt-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#6B5F54]">
                  {hi ? 'आधिकारिक प्रशासनिक संदर्भ' : 'Official Civic References'}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {officialSources.map((src) => (
                    <a
                      key={src.href}
                      href={src.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD3C3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#151210] transition-colors hover:border-[var(--saffron)] hover:text-[var(--saffron)]"
                    >
                      <span>{t(src.name)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  <Link
                    href={getHref('/public-life')}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD3C3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--navy)] transition-colors hover:border-[var(--saffron)] hover:text-[var(--saffron)]"
                  >
                    <span>{hi ? 'जनसेवा विवरण देखें' : 'Read Public Service'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Structured Q&A Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {faqItems.map((item, idx) => (
              <article
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E2D8] bg-[#FAF6EE]/70 p-5 sm:p-6"
              >
                <div>
                  <h3 className="font-editorial text-xl font-bold leading-snug text-[#151210]">
                    {t(item.q)}
                  </h3>
                  <p className="mt-2.5 text-justify text-sm leading-relaxed text-[#4A433B]">
                    {t(item.a)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
