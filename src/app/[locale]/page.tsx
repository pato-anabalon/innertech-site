import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { HomeView } from '@/components/templates/home-view';

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <HomeView />;
}
