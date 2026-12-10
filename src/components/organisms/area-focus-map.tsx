'use client';

import { useState } from 'react';

import { AreasMap } from '@/components/organisms/areas-map';

// The Auckland map on an area page: this zone lit, with its case studies showing. Pointing at another
// zone lights that one instead; moving away comes back to this one.
export function AreaFocusMap({ slug }: { slug: string }) {
  const [hot, setHot] = useState<string | null>(null);

  return <AreasMap hot={hot ?? slug} onHot={setHot} onNavigate={() => {}} />;
}
