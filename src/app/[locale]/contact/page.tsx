import type { Locale } from '@/types';
import { ContactSection } from '@/components/contact/ContactSection';
import { PageSeoBlock } from '@/components/seo/PageSeoBlock';

export default async function LocalizedContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  return (
    <>
      <ContactSection as="h1" />
      <PageSeoBlock locale={lang} pageKey="contact" />
    </>
  );
}
