'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/languageContext';
import { Button } from '@/components/ui/Button';
import type { HeroSlide } from '@/types';

/** Renders 2-line hero headings: on name slide, keeps surname black and highlights "Rinku" in orange. */
export function HeroHeadingText({ text, isNameSlide }: { text: string; isNameSlide: boolean }) {
  if (!text.includes('\n')) return <>{text}</>;
  const [line1, line2] = text.split('\n');
  if (!isNameSlide) {
    return (
      <>
        {line1}
        <br />
        <span className="text-saffron">{line2}</span>
      </>
    );
  }
  const spaceIdx = line2.indexOf(' ');
  return (
    <>
      {line1}
      <br />
      {spaceIdx !== -1 ? (
        <>
          {line2.slice(0, spaceIdx)}{' '}
          <span className="text-saffron">{line2.slice(spaceIdx + 1)}</span>
        </>
      ) : (
        line2
      )}
    </>
  );
}

/** Poster hero slide: full-width image with the usual hero text laid over its empty left side. */
export function HeroPoster({
  slide,
  isPrimaryHeading = false,
}: {
  slide: HeroSlide;
  isPrimaryHeading?: boolean;
}) {
  const { t, getHref, dict } = useLanguage();
  const isNameSlide = slide.id === 'hero-poster';
  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F8F4ED]">
      {/* Desktop: full-width seamless left background + full-height uncropped poster on the right */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          key={`poster-bg-${slide.image}`}
          src={slide.image}
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="object-cover object-left"
        />
        <div
          className="relative ml-auto h-full aspect-video max-w-full"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, transparent 12%, #000 38%, #000 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 12%, #000 38%, #000 100%)',
          }}
        >
          <Image
            key={`poster-${slide.image}`}
            src={slide.image}
            alt={dict.hero.leaderCardTitle}
            fill
            priority
            sizes="100vw"
            className="object-contain object-right"
          />
        </div>
      </div>

      {/* Phones and tablets: real mobile banner cleanly fitted to exact viewport height without scroll */}
      {slide.mobileImage && (
        <div className="hero-mobile-poster-stage absolute inset-0 overflow-hidden bg-[#F8F4ED] lg:hidden">
          <Image
            key={`poster-mobile-bg-${slide.mobileImage}`}
            src={slide.mobileImage}
            alt={dict.hero.leaderCardTitle}
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>
      )}

      <div className={`z-10 flex flex-col justify-center ${slide.mobileImage ? 'absolute inset-x-0 top-20 sm:top-24 max-lg:bottom-auto' : 'relative shrink-0 pt-14 sm:pt-20 lg:pt-0'} px-7 sm:px-12 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[64%] xl:w-[60%] lg:py-6 lg:pl-[clamp(56px,7vw,120px)] lg:pr-8`}>
        {/* Same text design as the other hero slides */}
        {slide.eyebrow && (
          <div className="eyebrow-label hero-eyebrow relative mb-2 sm:mb-3 lg:mb-4 inline-flex w-fit items-center rounded-sm border border-[#F2E4D7] bg-[#FFF9F2] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B94F0B] shadow-sm sm:px-4 sm:py-2 sm:text-xs">
            {t(slide.eyebrow)}
          </div>
        )}

        <HeadingTag
          key={`hero-heading-${slide.id}-${t(slide.heading)}`}
          data-no-split="true"
          className="hero-name-heading max-w-[1100px] font-editorial font-bold text-[#151210] text-[clamp(38px,10.4vw,58px)] sm:text-[62px] md:text-[74px] lg:text-[clamp(54px,min(5.8vw,11svh),108px)] leading-[1.06] sm:leading-[1.04] tracking-[-0.02em]"
        >
          <HeroHeadingText text={t(slide.heading)} isNameSlide={isNameSlide} />
        </HeadingTag>

        {slide.nickname && (
          <p
            key={`hero-nickname-${slide.id}-${t(slide.nickname)}`}
            data-no-split="true"
            className="mt-1 sm:mt-2 font-editorial text-[clamp(26px,6.8vw,34px)] sm:text-[34px] md:text-[38px] lg:text-[clamp(28px,min(2.8vw,5.4svh),48px)] font-bold text-saffron tracking-normal"
          >
            {t(slide.nickname)}
          </p>
        )}

        {slide.subtitle && (
          <p
            key={`hero-subtitle-${slide.id}-${t(slide.subtitle)}`}
            data-no-split="true"
            className="mt-2 sm:mt-3.5 max-w-[780px] font-editorial text-[clamp(16px,4.4vw,20px)] sm:text-[21px] md:text-[23px] lg:text-[clamp(17px,min(1.85vw,3.6svh),30px)] font-medium sm:font-semibold leading-[1.35] text-[#1E1916] whitespace-pre-line tracking-normal"
          >
            {t(slide.subtitle)}
          </p>
        )}

        {t(slide.description).trim() && (
          <p className="mt-2.5 sm:mt-3.5 max-w-[700px] text-xs sm:text-sm md:text-[15px] lg:text-base font-normal leading-[1.65] text-[#4A433D]">
            {t(slide.description)}
          </p>
        )}

        {(slide.primaryCta || slide.secondaryCta) && (
          <div className="mt-3 sm:mt-6 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 max-lg:flex-row max-lg:gap-2">
            {slide.primaryCta && (
              <Button
                href={getHref(slide.primaryCta.path)}
                variant="primary"
                size="lg"
                icon="arrow"
                className="w-full justify-center bg-white px-3 py-3 text-center text-sm leading-snug text-[#F5660A] hover:bg-[#FFF5E9] sm:w-auto sm:px-6 sm:py-3.5 sm:text-base max-lg:w-auto max-lg:flex-1 max-lg:whitespace-nowrap max-lg:rounded-full max-lg:bg-[#F5660A] max-lg:px-2 max-lg:py-2 max-lg:text-[11px] max-lg:text-white max-lg:shadow-md max-lg:hover:bg-[#D45300]"
              >
                {t(slide.primaryCta.label)}
              </Button>
            )}

            {slide.secondaryCta && (
              <Button
                href={getHref(slide.secondaryCta.path)}
                variant="secondary"
                size="lg"
                className="w-full justify-center px-3 py-3 text-center text-sm leading-snug sm:w-auto sm:px-6 sm:py-3.5 sm:text-base max-lg:w-auto max-lg:flex-1 max-lg:whitespace-nowrap max-lg:rounded-full max-lg:border-[#E8E2D8] max-lg:bg-white/90 max-lg:px-2 max-lg:py-2 max-lg:text-[11px] max-lg:text-[#151210] max-lg:shadow-sm"
              >
                {t(slide.secondaryCta.label)}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Phones and tablets without a portrait poster: the photo fills the rest of the screen under the text */}
      {!slide.mobileImage && (
        <div className="relative min-h-[200px] flex-1 lg:hidden">
          <Image
            key={`poster-mobile-${slide.image}`}
            src={slide.image}
            alt={dict.hero.leaderCardTitle}
            fill
            sizes="100vw"
            className="object-cover object-[94%_15%]"
          />
          <div className="absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-[#F8F4ED] to-transparent" />
        </div>
      )}
    </div>
  );
}
