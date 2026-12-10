import type { Localized } from '@/lib/localized';
import type { PhotoId } from './media';

export type Area = {
  slug: string;
  name: string;
  suburbs: string[];
  intro: Localized;
  // Page title / H1: the services and the zone, for "gate repairs north shore" style searches.
  seoTitle: Localized;
  // The search result snippet, under about 155 characters.
  metaDescription: Localized;
  // A short local paragraph or two. Draft copy, to be confirmed by Innertech.
  body: Localized<string[]>;
  photo: PhotoId;
};

// Service area from the client brief. Area pages are built from this list. Which suburbs belong to
// which zone is still to be confirmed by Innertech.
export const areas: Area[] = [
  {
    slug: 'north-shore',
    name: 'North Shore',
    suburbs: ['Takapuna', 'Albany', 'Glenfield', 'Devonport', 'Browns Bay', 'Northcote'],
    intro: { en: 'Gate automation, repairs and servicing for homes and businesses across the North Shore.' },
    seoTitle: { en: 'Gate Automation & Repairs North Shore' },
    metaDescription: {
      en: "Gate automation, repairs and servicing on Auckland's North Shore: Takapuna, Albany, Glenfield, Devonport and nearby. Free quotes on new automation."
    },
    body: {
      en: [
        'From clifftop homes in Devonport to new subdivisions in Albany, North Shore driveways see everything from steep slopes to salt air off the harbour.',
        'We install and repair swing and sliding gate automation, intercoms and access control across the Shore, and service the motors and gates already in place.'
      ]
    },
    photo: 'slatted-gate-sea-view'
  },
  {
    slug: 'silverdale',
    name: 'Silverdale & Orewa',
    suburbs: ['Silverdale', 'Orewa', 'Red Beach', 'Whangaparāoa', 'Millwater'],
    intro: { en: 'Rural and residential gates on the Hibiscus Coast, from Orewa to Silverdale.' },
    seoTitle: { en: 'Gate Automation & Repairs Silverdale & Orewa' },
    metaDescription: {
      en: 'Gate automation, repairs and servicing in Silverdale, Orewa, Red Beach, Whangaparāoa and Millwater, on the Hibiscus Coast. Free quotes.'
    },
    body: {
      en: [
        'The Hibiscus Coast mixes coastal homes, new estates and lifestyle blocks, so gates here range from short residential sliders to long rural swing gates.',
        'We automate, repair and service them from Orewa to Silverdale and along the Whangaparāoa Peninsula.'
      ]
    },
    photo: 'slatted-gate-coastal-home'
  },
  {
    slug: 'central-auckland',
    name: 'Central Auckland',
    suburbs: ['Remuera', 'Epsom', 'Kohimarama', 'Freemans Bay', 'Ponsonby', 'Mt Eden'],
    intro: { en: 'Driveway and apartment gates in central Auckland, where most of our recent work stands.' },
    seoTitle: { en: 'Gate Automation & Repairs Central Auckland' },
    metaDescription: {
      en: 'Gate automation, repairs and servicing in central Auckland: Remuera, Epsom, Kohimarama, Ponsonby, Mt Eden and nearby. Free quotes on new gates.'
    },
    body: {
      en: [
        'Central Auckland driveways are often short, tight and close to the street, which makes a reliable, well-set-up gate matter even more.',
        'We install, automate, repair and service residential and apartment gates across the central suburbs, including recent work in Kohimarama, Epsom and Remuera.'
      ]
    },
    photo: 'kohimarama-sliding-gate'
  },
  {
    slug: 'west-auckland',
    name: 'West Auckland',
    suburbs: ['Henderson', 'Titirangi', 'Massey', 'Te Atatū', 'Kumeū'],
    intro: { en: 'Gate repairs and automation from Te Atatū to Kumeū.' },
    seoTitle: { en: 'Gate Automation & Repairs West Auckland' },
    metaDescription: {
      en: 'Gate automation, repairs and servicing in West Auckland: Henderson, Titirangi, Massey, Te Atatū and Kumeū. Free quotes on new automation.'
    },
    body: {
      en: [
        'West Auckland runs from established suburbs to bush-clad sections in Titirangi and lifestyle properties out to Kumeū.',
        'We repair and automate sliding and swing gates across the west, and keep existing systems running with regular servicing.'
      ]
    },
    photo: 'slatted-gate-landscaped'
  },
  {
    slug: 'east-auckland',
    name: 'East Auckland',
    suburbs: ['Howick', 'Botany', 'Pakuranga', 'Flat Bush', 'Beachlands'],
    intro: { en: 'Automatic gates and intercoms for East Auckland homes and businesses.' },
    seoTitle: { en: 'Gate Automation & Repairs East Auckland' },
    metaDescription: {
      en: 'Gate automation, intercoms and repairs in East Auckland: Howick, Botany, Pakuranga, Flat Bush and Beachlands. Free quotes on new automation.'
    },
    body: {
      en: [
        'East Auckland has many newer homes and townhouse developments, where automatic gates and intercoms are part of everyday access.',
        'We install, repair and service gate automation, video intercoms and keypads from Pakuranga and Howick to Flat Bush and Beachlands.'
      ]
    },
    photo: 'modern-house-gate'
  },
  {
    slug: 'south-auckland',
    name: 'South Auckland',
    suburbs: ['Manukau', 'Māngere', 'Manurewa', 'Papakura', 'Takanini'],
    intro: { en: 'Commercial, school and residential gates across South Auckland.' },
    seoTitle: { en: 'Gate Automation & Repairs South Auckland' },
    metaDescription: {
      en: 'Commercial, school and residential gate automation, repairs and servicing in South Auckland: Manukau, Māngere, Manurewa, Papakura and Takanini.'
    },
    body: {
      en: [
        "South Auckland's gates work hard: schools, commercial yards and busy residential streets need gates that open every time.",
        'We automate, repair and maintain residential, commercial and school gates across the south, including recent work in Manurewa and Māngere.'
      ]
    },
    photo: 'everglade-school-gate'
  },
  {
    slug: 'drury',
    name: 'Drury',
    suburbs: ['Drury', 'Karaka', 'Bombay', 'Ramarama'],
    intro: { en: 'Rural driveway gates and automation around Drury, Karaka and Bombay.' },
    seoTitle: { en: 'Gate Automation & Repairs Drury' },
    metaDescription: {
      en: 'Rural driveway gates, automation and repairs around Drury, Karaka, Bombay and Ramarama. Free quotes on new gates and automation.'
    },
    body: {
      en: [
        'Around Drury, Karaka and Bombay, many gates guard long rural driveways, where solar or long-distance setups and solid hardware make the difference.',
        'We supply, automate, repair and service rural and residential gates across the area, including recent work in Bombay.'
      ]
    },
    photo: 'bombay-gate-wide'
  },
  {
    slug: 'pukekohe',
    name: 'Pukekohe',
    suburbs: ['Pukekohe', 'Paerata', 'Patumāhoe', 'Buckland'],
    intro: { en: 'Farm, lifestyle-block and town gates in Pukekohe and the surrounding district.' },
    seoTitle: { en: 'Gate Automation & Repairs Pukekohe' },
    metaDescription: {
      en: 'Farm, lifestyle-block and town gate automation, repairs and servicing in Pukekohe, Paerata, Patumāhoe and Buckland. Free quotes on new automation.'
    },
    body: {
      en: [
        'Pukekohe and the surrounding district have everything from town sections to working farms and lifestyle blocks.',
        'We automate, repair and service gates of every size here, from residential sliders to wide farm and lifestyle-block entrances.'
      ]
    },
    photo: 'bombay-gate-autumn'
  }
];

export const getArea = (slug: string) => areas.find((area) => area.slug === slug);
