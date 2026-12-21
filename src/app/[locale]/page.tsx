import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { getDictionary } from '@/data/translations';
import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import { GalleryTabs, NewsSection, ServiceCards, StoryFeature, VideosRow } from '@/components/story/HomeSections';
import { Banner, Timeline } from '@/components/story/Blocks';
import { LatestSocialMedia } from '@/components/home/LatestSocialMedia';
import { HomeConnectCards } from '@/components/home/HomeConnectCards';
import { HomeFaqSection } from '@/components/home/HomeFaqSection';
import { InstagramUpdates } from '@/components/home/InstagramFeed';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  const dict = getDictionary(lang);
  const base = pageMetadata({
    locale: lang,
    path: '',
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
  });

  return {
    ...base,
    title: {
      absolute: dict.meta.siteTitle,
    },
  };
}

export default function LocalizedHomePage() {
  return (
    <>
      <Hero />
      <StoryFeature />
      <Timeline />
      <ServiceCards />
      <Banner cta={{ href: '/journey', label: { en: 'Discover his journey', hi: 'उनकी यात्रा जानें' } }} />
      <NewsSection />
      <GalleryTabs />
      <VideosRow />
      <HomeConnectCards />
      <HomeFaqSection />
      <LatestSocialMedia
        instagramCard={<InstagramUpdates />}
      />
    </>
  );
}
