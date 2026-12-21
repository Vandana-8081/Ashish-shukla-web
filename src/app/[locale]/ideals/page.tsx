import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { seoMetadataForPage } from '@/lib/seo';
import { IdealsPage } from '@/components/ideals/IdealsPage';
import { PageSeoBlock } from '@/components/seo/PageSeoBlock';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadataForPage(locale, 'ideals');
}

export default async function IdealsRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  return (
    <>
      <IdealsPage />
      <PageSeoBlock locale={lang} pageKey="ideals" />
    </>
  );
}
