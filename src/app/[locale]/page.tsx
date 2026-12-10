import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { HomeView } from '@/components/templates/home-view';
import type { Locale } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: { canonical: localizedUrl('/', locale as Locale), languages: languageAlternates('/') }
  };
}

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <HomeView />;
}
