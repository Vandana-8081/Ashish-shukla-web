import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { seoMetadataForPage } from '@/lib/seo';
import { JourneyIntro } from '@/components/story/JourneyExtra';
import { Chapters } from '@/components/story/Chapters';
import { NextChapter, Closing } from '@/components/story/Sections';
import { Timeline } from '@/components/story/Blocks';
import { PageSeoBlock } from '@/components/seo/PageSeoBlock';
import { chapters } from '@/data/story';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadataForPage(locale, 'journey');
}

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  return (
    <>
      <JourneyIntro />
      <Timeline showHead={false} />
      <Chapters items={chapters} />
      <NextChapter />
      <Closing />
      <PageSeoBlock locale={lang} pageKey="journey" />
    </>
  );
}
