import type { Metadata } from 'next';
import { seoMetadataForPage } from '@/lib/seo';
import type { ReactNode } from 'react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadataForPage(locale, 'contact');
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
