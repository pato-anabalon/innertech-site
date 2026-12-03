import { areas } from '@/data/areas';
import type { PhotoId } from '@/data/media';
import { featuredProjects } from '@/data/projects';
import { services } from '@/data/services';
import type { Locale } from '@/i18n/locales';
import { pick } from '@/lib/localized';

export type MenuKey = 'services' | 'projects' | 'areas' | 'about';

export type MenuLink = { id: string; href: string; label: string };

export type MenuCard = { id: string; href: string; title: string; place: string; photo: PhotoId };

export type MenuPanel = {
  key: MenuKey;
  allHref: string;
  links: MenuLink[];
  // Long lists (the eight areas) sit in two columns so the cards stay on screen.
  columns: 1 | 2;
  cards: MenuCard[];
};

export const menuKeys: MenuKey[] = ['services', 'projects', 'areas', 'about'];

// The about page's parts, plus the pages that back up what it says about the company.
export const aboutLinks = [
  { id: 'story', href: '/about#story' },
  { id: 'vision', href: '/about#vision' },
  { id: 'team', href: '/about#team' },
  { id: 'reviews', href: '/reviews' },
  { id: 'faq', href: '/faq' }
] as const;

export type AboutLinkId = (typeof aboutLinks)[number]['id'];

const caseStudy = (index: number): MenuCard => {
  const project = featuredProjects[index % featuredProjects.length];

  return {
    id: project.slug,
    href: `/projects/${project.slug}`,
    title: project.name,
    place: project.suburb,
    photo: project.photo
  };
};

// Each panel shows a different trio of case studies, so opening the next one always shows new work.
export const buildMenuPanels = (locale: Locale, aboutLabels: Record<AboutLinkId, string>): MenuPanel[] => [
  {
    key: 'services',
    allHref: '/services',
    columns: 1,
    links: services.map((service) => ({
      id: service.slug,
      href: `/services/${service.slug}`,
      label: pick(service.name, locale)
    })),
    cards: [0, 1, 2].map(caseStudy)
  },
  {
    key: 'projects',
    allHref: '/projects',
    columns: 1,
    links: featuredProjects.map((project) => ({
      id: project.slug,
      href: `/projects/${project.slug}`,
      label: `${project.name}, ${project.suburb}`
    })),
    cards: [3, 4, 0].map(caseStudy)
  },
  {
    key: 'areas',
    allHref: '/areas',
    columns: 2,
    links: areas.map((area) => ({ id: area.slug, href: `/areas/${area.slug}`, label: area.name })),
    cards: [2, 3, 4].map(caseStudy)
  },
  {
    key: 'about',
    allHref: '/about',
    columns: 1,
    links: aboutLinks.map((link) => ({ ...link, label: aboutLabels[link.id] })),
    cards: [1, 2, 3].map(caseStudy)
  }
];
