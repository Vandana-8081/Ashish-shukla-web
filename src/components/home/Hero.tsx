'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/languageContext';
import { heroSlides } from '@/data/heroSlides';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroHeadingText, HeroPoster } from '@/components/home/HeroPoster';
import { Autoplay, Keyboard, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

// Feather the photo's edges into the section background so it never reads as a card.
const mobilePhotoMask = {
  maskImage: 'linear-gradient(to bottom, transparent 0, #000 12%, #000 100%)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 12%, #000 100%)',
} as React.CSSProperties;

const desktopPhotoMask = {
  maskImage: 'linear-gradient(to right, transparent 0, #000 22%, #000 86%, transparent 100%)',
  WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 22%, #000 86%, transparent 100%)',
} as React.CSSProperties;

export function Hero() {
  const { t, dict, getHref } = useLanguage();

  const [currentSlide, setCurrentSlide] = useState(0);
  // Mobile photo box follows each slide's own proportions: full width, never cropped.
  const [mobilePhotoRatio, setMobilePhotoRatio] = useState(4 / 5);
  const mobileImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (heroSlides.length <= 1 || heroSlides.every((item) => item.poster)) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  // onLoad can fire before hydration for cached images, so also read the size of an already-loaded image.
  useEffect(() => {
    const img = mobileImageRef.current;
    if (img?.complete && img.naturalWidth && img.naturalHeight) {
      setMobilePhotoRatio(img.naturalWidth / img.naturalHeight);
    }
  }, [currentSlide]);

  return (
    <section
      data-no-split="true"
      className="
        hero-section
        hero-viewport-fit
        relative
        w-full
        overflow-hidden
        bg-[#F8F4ED]
        border-b
        border-[#E8E2D8]
      "
    >
      {slide.poster && (
        <Swiper
          navigation={heroSlides.length > 1}
          modules={[Autoplay, Keyboard, Navigation]}
          loop={heroSlides.length > 1}
          autoplay={heroSlides.length > 1 ? { delay: 5000, disableOnInteraction: false } : false}
          keyboard={{ enabled: true, onlyInViewport: true }}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
          className="hero-swiper !absolute !inset-0 !h-full"
        >
          {heroSlides.map((heroSlide, index) => (
            <SwiperSlide key={heroSlide.id}>
              <HeroPoster slide={heroSlide} isPrimaryHeading={index === 0} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {!slide.poster && (
        <>
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      {/* Soft warm glow */}
      <div
        className="
          absolute
          left-[-180px]
          bottom-[-220px]
          w-[650px]
          h-[500px]
          rounded-full
          bg-[#F5660A]/[0.06]
          blur-3xl
          pointer-events-none
        "
      />

      {/* =====================================================
          DECORATIVE CURVE / SAFFRON SHAPE
          Similar visual language to your reference
      ====================================================== */}

      <div
        className="
          absolute
          right-[-120px]
          bottom-[-260px]
          w-[720px]
          h-[480px]
          rounded-[50%]
          border-[80px]
          border-[#F5660A]/[0.08]
          rotate-[-8deg]
          pointer-events-none
        "
      />

      <Container
        size="wide"
        className="
          relative
          z-10
          h-full
          w-full
          min-h-[inherit]
        "
      >
        <div
          className="
            relative
            h-full
            w-full
            min-h-0
            grid
            grid-cols-1
            lg:grid-cols-12
            items-center
          "
        >
          {/* =================================================
              LEFT CONTENT
          ================================================== */}

          <div
            className="
              relative
              z-20
              lg:col-span-7
              xl:col-span-7
              flex
              flex-col
              justify-center
              pt-16 sm:pt-20 pb-3 sm:pb-5 lg:py-8
              pr-0
              lg:pr-8
            "
          >
            {/* Eyebrow */}
            {slide.eyebrow && (
              <div className="eyebrow-label hero-eyebrow relative mb-2 sm:mb-3 inline-flex w-fit items-center rounded-sm border border-[#F2E4D7] bg-[#FFF9F2] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B94F0B] shadow-sm sm:px-4 sm:py-2 sm:text-xs">
                {t(slide.eyebrow)}
              </div>
            )}

            {/* Main Heading */}
            <h1
              key={`hero-heading-main-${slide.id}-${t(slide.heading)}`}
              data-no-split="true"
              className="hero-name-heading max-w-[1100px] font-editorial font-bold text-[#151210] text-[clamp(38px,10.4vw,58px)] sm:text-[62px] md:text-[74px] lg:text-[clamp(54px,min(5.8vw,11svh),108px)] leading-[1.06] sm:leading-[1.04] tracking-[-0.02em]"
            >
              <HeroHeadingText text={t(slide.heading)} isNameSlide={slide.id === 'hero-poster'} />
            </h1>

            {slide.nickname && (
              <p
                key={`hero-nickname-main-${slide.id}-${t(slide.nickname)}`}
                data-no-split="true"
                className="mt-1 sm:mt-2 font-editorial text-[clamp(26px,6.8vw,34px)] sm:text-[34px] md:text-[38px] lg:text-[clamp(28px,min(2.8vw,5.4svh),48px)] font-bold text-saffron tracking-normal"
              >
                {t(slide.nickname)}
              </p>
            )}

            {/* Subtitle */}
            {slide.subtitle && (
              <p
                key={`hero-subtitle-main-${slide.id}-${t(slide.subtitle)}`}
                data-no-split="true"
                className="mt-2.5 sm:mt-3.5 max-w-[720px] font-editorial text-[20px] sm:text-[19px] md:text-[23px] lg:text-[28px] xl:text-[32px] font-medium sm:font-semibold leading-[1.35] text-[#1E1916] whitespace-pre-line tracking-normal"
              >
                {t(slide.subtitle)}
              </p>
            )}

            {/* Description */}
            {t(slide.description).trim() && (
              <p
                className="
                  mt-2.5 sm:mt-3.5
                  max-w-[700px]
                  text-xs sm:text-sm md:text-[15px] lg:text-base
                  text-[#4A433D]
                  leading-[1.65]
                  font-normal
                "
              >
                {t(slide.description)}
              </p>
            )}

            {/* CTA Buttons */}
            {(slide.primaryCta || slide.secondaryCta) && (
              <div
                className="
                  mt-4
                  sm:mt-6
                  flex
                  flex-col sm:flex-row sm:flex-wrap
                  items-stretch sm:items-center
                  gap-2.5 sm:gap-4
                "
              >
                {slide.primaryCta && (
                  <Button
                    href={getHref(slide.primaryCta.path)}
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    className="w-full sm:w-auto justify-center px-3 py-3 text-center text-sm leading-snug sm:px-6 sm:py-3.5 sm:text-base bg-white text-[#F5660A] hover:bg-[#FFF5E9]"
                  >
                    {t(slide.primaryCta.label)}
                  </Button>
                )}

                {slide.secondaryCta && (
                  <Button
                    href={getHref(slide.secondaryCta.path)}
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto justify-center px-3 py-3 text-center text-sm leading-snug sm:px-6 sm:py-3.5 sm:text-base"
                  >
                    {t(slide.secondaryCta.label)}
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* =================================================
              RIGHT IMAGE
          ================================================== */}

          <div
            className="
              absolute
              right-[-5%]
              bottom-0
              hidden
              lg:block
              lg:col-span-5
              w-[53%]
              h-full
              pointer-events-none
            "
          >
            {/* Main image */}
            <div className="absolute inset-0" style={desktopPhotoMask}>

              <Image
                key={slide.image}
                src={slide.image}
                alt={dict.hero.leaderCardTitle}
                fill
                priority
                sizes="(max-width: 1024px) 0vw, 55vw"
                className="
                  object-contain
                  object-center
                "
              />

              {/* Left fade — blends image into cream background */}
              <div
                className="
                  absolute
                  inset-y-0
                  left-0
                  w-[42%]
                  bg-gradient-to-r
                  from-[#F8F4ED]
                  via-[#F8F4ED]/75
                  to-transparent
                "
              />

              {/* Bottom fade */}
              <div
                className="
                  absolute
                  inset-x-0
                  bottom-0
                  h-[28%]
                  bg-gradient-to-t
                  from-[#F8F4ED]
                  via-[#F8F4ED]/35
                  to-transparent
                "
              />

              {/* Top soft fade */}
              <div
                className="
                  absolute
                  inset-x-0
                  top-0
                  h-[15%]
                  bg-gradient-to-b
                  from-[#F8F4ED]/45
                  to-transparent
                "
              />

              {/* Very subtle warm image tint */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-tr
                  from-[#F5660A]/[0.03]
                  via-transparent
                  to-[#F5660A]/[0.04]
                  mix-blend-multiply
                "
              />
            </div>
          </div>

          {/* =================================================
              MOBILE IMAGE
          ================================================== */}

          <div
            className="
              lg:hidden
              relative
              -mx-4
              sm:-mx-6
              w-auto
              max-h-[35svh]
              flex-1
              min-h-0
              mt-2
            "
            style={{ aspectRatio: mobilePhotoRatio }}
          >
            <div className="absolute inset-0" style={mobilePhotoMask}>

              <Image
                key={`mobile-${slide.image}`}
                ref={mobileImageRef}
                src={slide.image}
                alt={dict.hero.leaderCardTitle}
                fill
                sizes="100vw"
                className="object-cover"
                onLoad={(event) => {
                  const { naturalWidth, naturalHeight } = event.currentTarget;
                  if (naturalWidth && naturalHeight) setMobilePhotoRatio(naturalWidth / naturalHeight);
                }}
              />

              {/* Top fade */}
              <div
                className="
                  absolute
                  inset-x-0
                  top-0
                  h-[8%]
                  bg-gradient-to-b
                  from-[#F8F4ED]
                  to-transparent
                "
              />

              {/* Bottom fade */}
              <div
                className="
                  absolute
                  inset-x-0
                  bottom-0
                  h-[12%]
                  bg-gradient-to-t
                  from-[#F8F4ED]
                  to-transparent
                "
              />
            </div>
          </div>
        </div>
      </Container>
        </>
      )}
    </section>
  );
}
