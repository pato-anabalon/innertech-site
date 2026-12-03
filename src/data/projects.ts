import type { Localized } from '@/lib/localized';
import type { PhotoId } from './media';

// Featured jobs for the home page. Full case studies move to the database in the projects phase.
export type FeaturedProject = {
  slug: string;
  name: string;
  suburb: string;
  summary: Localized;
  photo: PhotoId;
  services: string[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'kohimarama-hopkins-crescent',
    name: 'Hopkins Crescent',
    suburb: 'Kohimarama',
    summary: { en: 'A black slatted sliding gate, built to suit and automated.' },
    photo: 'kohimarama-driveway',
    services: ['gate-automation', 'custom-gates-fences', 'gate-motors']
  },
  {
    slug: 'epsom-manukau-road',
    name: 'Manukau Road',
    suburb: 'Epsom',
    summary: { en: 'A bronze sliding gate set between stone walls on a busy road.' },
    photo: 'epsom-sliding-gate',
    services: ['custom-gates-fences', 'gate-automation', 'gate-repairs']
  },
  {
    slug: 'everglade-primary-school',
    name: 'Everglade Primary School',
    suburb: 'Manurewa',
    summary: { en: 'Automated car park and pedestrian gates for a primary school.' },
    photo: 'everglade-school-gate',
    services: ['commercial-industrial', 'gate-automation', 'servicing-maintenance', 'intercoms-access-control']
  },
  {
    slug: 'bombay-paparata-road',
    name: 'Paparata Road',
    suburb: 'Bombay',
    summary: { en: 'An arched swing gate automated for a rural driveway.' },
    photo: 'bombay-swing-gate',
    services: ['gate-automation', 'gate-motors', 'custom-gates-fences']
  },
  {
    slug: 'mangere-tidal-road',
    name: 'Tidal Road',
    suburb: 'Māngere',
    summary: { en: 'Security pedestrian gates for a commercial entry.' },
    photo: 'mangere-pedestrian-gate',
    services: ['commercial-industrial', 'intercoms-access-control', 'gate-repairs', 'servicing-maintenance']
  }
];
