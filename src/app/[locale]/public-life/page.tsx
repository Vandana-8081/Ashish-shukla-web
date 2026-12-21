import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { seoMetadataForPage } from '@/lib/seo';
import { ServicePage } from '@/components/story/Pages2';
import { PageSeoBlock } from '@/components/seo/PageSeoBlock';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadataForPage(locale, 'publicLife');
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  return (
    <>
      <ServicePage />
      <PageSeoBlock locale={lang} pageKey="publicLife" />
    </>
  );
}
