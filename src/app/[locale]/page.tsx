import { Hero } from '@/components/home/Hero';
import { GalleryTabs, NewsSection, ServiceCards, StoryFeature, VideosRow } from '@/components/story/HomeSections';
import { Banner, Timeline } from '@/components/story/Blocks';
import { LatestSocialMedia } from '@/components/home/LatestSocialMedia';
import { HomeConnectCards } from '@/components/home/HomeConnectCards';
import { InstagramUpdates } from '@/components/home/InstagramFeed';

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
      <LatestSocialMedia
        instagramCard={<InstagramUpdates />}
      />
    </>
  );
}
