'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  IdCard,
  ImageIcon,
  Mail,
  MapPin,
  PenLine,
} from 'lucide-react';
import { useLanguage } from '@/lib/languageContext';
import { SlideIn } from '@/components/story/motion';

export function HomeConnectCards() {
  const { locale, getHref } = useLanguage();
  const hi = locale === 'hi';

  const greetingCopy = hi
    ? {
        cardHeading: 'शुभकामनाएँ',
        yourName: 'आपका नाम',
        yourVillage: 'आपका गाँव',
        title: 'आपके नाम से शुभकामना',
        description:
          'त्योहार या अवसर चुनें, अपना नाम और फोटो जोड़ें, और कार्ड अपने परिवार व गाँव के साथ साझा करें।',
        chips: [
          { icon: ImageIcon, label: 'अवसर चुनें' },
          { icon: PenLine, label: 'नाम व फोटो जोड़ें' },
          { icon: Download, label: 'डाउनलोड या साझा करें' },
        ],
        cta: 'शुभकामनाएँ',
      }
    : {
        cardHeading: 'Greetings',
        yourName: 'Your Name',
        yourVillage: 'Your Village',
        title: 'Greetings in Your Name',
        description:
          'Choose a festival or occasion, add your name and photo, and share the card with your family and village.',
        chips: [
          { icon: ImageIcon, label: 'Choose Occasion' },
          { icon: PenLine, label: 'Add Name & Photo' },
          { icon: Download, label: 'Download or Share' },
        ],
        cta: 'Create E-Card',
      };

  const contactCopy = hi
    ? {
        topTag: '166 विधानसभा भगवंतनगर · जनसंपर्क',
        emailLabel: 'ईमेल',
        emailValue: 'ashishshuklaoffice@gmail.com',
        areaLabel: 'क्षेत्र',
        areaValue: '166 विधानसभा भगवंतनगर',
        locationLabel: 'स्थान',
        locationValue: 'नगर पंचायत भगवंतनगर, उन्नाव, उत्तर प्रदेश',
        title: 'सीधा संवाद एवं संपर्क',
        description:
          'जनसमस्या, कार्यक्रम आमंत्रण या अभियान से जुड़ने के लिए अपने गाँव व क्षेत्र की जानकारी सीधे टीम तक पहुँचाएँ।',
        chips: [
          { icon: Mail, label: 'संदेश भेजें' },
          { icon: MapPin, label: 'भगवंतनगर कार्यालय' },
        ],
        cta: 'संपर्क करें',
      }
    : {
        topTag: '166 Bhagwantnagar Assembly · Public Outreach',
        emailLabel: 'Email',
        emailValue: 'ashishshuklaoffice@gmail.com',
        areaLabel: 'Constituency',
        areaValue: '166 Bhagwantnagar Assembly',
        locationLabel: 'Location',
        locationValue: 'Nagar Panchayat Bhagwantnagar, Unnao, UP',
        title: 'Direct Dialogue & Contact',
        description:
          'Share your village and constituency details directly with the team for public concerns, event invitations, or outreach.',
        chips: [
          { icon: Mail, label: 'Send Message' },
          { icon: MapPin, label: 'Bhagwantnagar Office' },
        ],
        cta: 'Contact Us',
      };

  return (
    <section className="section-pad overflow-x-clip bg-[var(--paper)]">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Card 1: E-Card Greetings */}
          <SlideIn direction="left" duration={1.1} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#E8E2D8] bg-white shadow-[0_14px_40px_rgba(16,24,31,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(16,24,31,0.12)]">
              {/* Top Mockup Showcase */}
              <div className="relative overflow-hidden bg-[#F3ECE1] px-5 pt-7 pb-10 sm:px-8 sm:pt-8 sm:pb-11">
                <div className="relative mx-auto max-w-[520px]">
                  {/* Stacked back layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-2.5 top-3 rounded-2xl bg-[#102234]/85 rotate-[1.8deg]"
                  />

                  {/* Main dark navy greeting mockup card */}
                  <div className="relative flex min-h-[185px] sm:min-h-[215px] items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2032] via-[#132940] to-[#0B1725] px-4 py-5 sm:px-7 sm:py-6 text-white shadow-xl -rotate-[1.2deg] transition-transform duration-500 group-hover:rotate-0">
                    <div className="relative z-10 w-[55%] pr-2">
                      <div className="font-editorial text-xl sm:text-[28px] font-bold tracking-tight text-white">
                        {greetingCopy.cardHeading}
                      </div>
                      <div className="my-3 sm:my-3.5 h-px w-full bg-white/15" />
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <span className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-lg border border-white/25 bg-white/5 text-white/75">
                          <ImageIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs sm:text-sm font-bold text-white">
                            {greetingCopy.yourName}
                          </div>
                          <div className="truncate text-[11px] sm:text-xs text-white/65">
                            {greetingCopy.yourVillage}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Leader Cutout Image on right */}
                    <div className="pointer-events-none absolute right-1 sm:right-3 bottom-0 h-[88%] sm:h-[94%] w-[43%] sm:w-[44%]">
                      <Image
                        src="/images/hero/ashish-card-cutout.png"
                        alt={hi ? 'आशीष शुक्ला' : 'Ashish Shukla'}
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-contain object-bottom"
                      />
                    </div>
                  </div>

                  {/* Overlapping bottom-left orange icon badge */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 left-2 sm:left-3 z-20 grid h-12 w-12 place-items-center rounded-xl bg-[#D8510B] text-white shadow-lg ring-4 ring-[#F3ECE1]"
                  >
                    <IdCard className="h-5 w-5" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 pt-8 sm:p-8 sm:pt-9">
                <h3 className="font-editorial text-2xl sm:text-[28px] font-bold leading-tight text-[#151210]">
                  {greetingCopy.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5D574F]">
                  {greetingCopy.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {greetingCopy.chips.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#4A433D]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#D8510B]" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-1">
                  <Link
                    href={getHref('/e-card')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D8510B] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#B94306] hover:-translate-y-0.5"
                  >
                    <span>{greetingCopy.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </SlideIn>

          {/* Card 2: Direct Dialogue & Contact */}
          <SlideIn direction="right" duration={1.35} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#E8E2D8] bg-white shadow-[0_14px_40px_rgba(16,24,31,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(16,24,31,0.12)]">
              {/* Top Mockup Showcase */}
              <div className="relative overflow-hidden bg-[#F3ECE1] px-5 pt-7 pb-10 sm:px-8 sm:pt-8 sm:pb-11">
                <div className="relative mx-auto max-w-[520px]">
                  {/* Stacked back layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-2.5 top-3 rounded-2xl bg-[#102234]/85 rotate-[1.8deg]"
                  />

                  {/* Main dark navy outreach mockup card */}
                  <div className="relative flex min-h-[195px] sm:min-h-[215px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2032] via-[#132940] to-[#0B1725] p-5 sm:p-6 text-white shadow-xl -rotate-[1.2deg] transition-transform duration-500 group-hover:rotate-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-[13px] font-bold tracking-wide text-[#F58220]">
                        {contactCopy.topTag}
                      </span>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#F5660A]" />
                    </div>

                    <div className="my-2.5 h-px w-full bg-white/10" />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="min-w-0">
                        <div className="text-[11px] text-white/55">{contactCopy.emailLabel}</div>
                        <div className="mt-0.5 truncate text-xs sm:text-[13px] font-bold text-white">
                          {contactCopy.emailValue}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-white/55">{contactCopy.areaLabel}</div>
                        <div className="mt-0.5 truncate text-xs sm:text-[13px] font-bold text-white">
                          {contactCopy.areaValue}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="text-[11px] text-white/55">{contactCopy.locationLabel}</div>
                      <div className="mt-0.5 text-xs sm:text-[13px] font-bold text-white">
                        {contactCopy.locationValue}
                      </div>
                    </div>
                  </div>

                  {/* Overlapping bottom-left orange icon badge */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 left-2 sm:left-3 z-20 grid h-12 w-12 place-items-center rounded-xl bg-[#D8510B] text-white shadow-lg ring-4 ring-[#F3ECE1]"
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 pt-8 sm:p-8 sm:pt-9">
                <h3 className="font-editorial text-2xl sm:text-[28px] font-bold leading-tight text-[#151210]">
                  {contactCopy.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5D574F]">
                  {contactCopy.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {contactCopy.chips.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#4A433D]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#D8510B]" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-1">
                  <Link
                    href={getHref('/contact')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D8510B] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#B94306] hover:-translate-y-0.5"
                  >
                    <span>{contactCopy.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
