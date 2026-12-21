import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { seoMetadataForPage } from '@/lib/seo';
import { AboutPage } from '@/components/story/AboutPage';
import { Chapters } from '@/components/story/Chapters';
import { Banner } from '@/components/story/Blocks';
import { PageSeoBlock } from '@/components/seo/PageSeoBlock';
import { chapters } from '@/data/story';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadataForPage(locale, 'about');
}

export default async function AboutRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  return (
    <>
      <AboutPage />
      <section id="journey" className="scroll-mt-24">
        <Chapters items={chapters.slice(0, 3)} />
      </section>
      <Banner
        image="/images/gallery/a10.jpg"
        position="object-[center_25%]"
        title={{
          en: 'Staying close to the people, hearing every concern, and working with trust for Bhagwantnagar.',
          hi: 'लोगों के बीच रहकर, हर समस्या को सुनकर, भरोसे के साथ भगवंतनगर के लिए कार्य करना।',
        }}
      />
      <PageSeoBlock locale={lang} pageKey="about" />
    </>
  );
}
