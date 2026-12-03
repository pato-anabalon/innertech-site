import type { Localized } from '@/lib/localized';

export type Area = {
  slug: string;
  name: string;
  suburbs: string[];
  intro: Localized;
};

// Service area from the client brief. Area pages are built from this list.
export const areas: Area[] = [
  {
    slug: 'north-shore',
    name: 'North Shore',
    suburbs: ['Takapuna', 'Albany', 'Glenfield', 'Devonport', 'Browns Bay', 'Northcote'],
    intro: { en: 'Gate automation, repairs and servicing for homes and businesses across the North Shore.' }
  },
  {
    slug: 'silverdale',
    name: 'Silverdale & Orewa',
    suburbs: ['Silverdale', 'Orewa', 'Red Beach', 'Whangaparāoa', 'Millwater'],
    intro: { en: 'Rural and residential gates on the Hibiscus Coast, from Orewa to Silverdale.' }
  },
  {
    slug: 'central-auckland',
    name: 'Central Auckland',
    suburbs: ['Remuera', 'Epsom', 'Kohimarama', 'Freemans Bay', 'Ponsonby', 'Mt Eden'],
    intro: { en: 'Driveway and apartment gates in central Auckland, where most of our recent work stands.' }
  },
  {
    slug: 'west-auckland',
    name: 'West Auckland',
    suburbs: ['Henderson', 'Titirangi', 'Massey', 'Te Atatū', 'Kumeū'],
    intro: { en: 'Gate repairs and automation from Te Atatū to Kumeū.' }
  },
  {
    slug: 'east-auckland',
    name: 'East Auckland',
    suburbs: ['Howick', 'Botany', 'Pakuranga', 'Flat Bush', 'Beachlands'],
    intro: { en: 'Automatic gates and intercoms for East Auckland homes and businesses.' }
  },
  {
    slug: 'south-auckland',
    name: 'South Auckland',
    suburbs: ['Manukau', 'Māngere', 'Manurewa', 'Papakura', 'Takanini'],
    intro: { en: 'Commercial, school and residential gates across South Auckland.' }
  },
  {
    slug: 'drury',
    name: 'Drury',
    suburbs: ['Drury', 'Karaka', 'Bombay', 'Ramarama'],
    intro: { en: 'Rural driveway gates and automation around Drury, Karaka and Bombay.' }
  },
  {
    slug: 'pukekohe',
    name: 'Pukekohe',
    suburbs: ['Pukekohe', 'Paerata', 'Patumāhoe', 'Buckland'],
    intro: { en: 'Farm, lifestyle-block and town gates in Pukekohe and the surrounding district.' }
  }
];
