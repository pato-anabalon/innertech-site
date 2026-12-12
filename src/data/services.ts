import type { Localized } from '@/lib/localized';
import type { PhotoId } from './media';

export type ServiceFaq = { question: Localized; answer: Localized };

export type Service = {
  slug: string;
  name: Localized;
  // Short line used in lists and the stepping statements on the home page.
  statement: Localized;
  // One line for the hero rail, under 90 characters.
  lead: Localized;
  // Page title / H1 pattern requested by the Google Ads review: "<Service> Auckland".
  seoTitle: Localized;
  summary: Localized;
  // The search result snippet: the service and "Auckland", under about 155 characters.
  metaDescription: Localized;
  body: Localized<string[]>;
  includes: Localized<string[]>;
  keywords: string[];
  photos: [PhotoId, PhotoId, PhotoId];
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: 'gate-automation',
    name: { en: 'Gate automation & installation' },
    statement: { en: 'New automation, installed' },
    lead: { en: 'Swing, sliding and barrier-arm automation, installed and commissioned. Free quotes.' },
    seoTitle: { en: 'Gate Automation Auckland' },
    summary: {
      en: 'New automation for swing and sliding gates and barrier arms, for homes, businesses and industrial sites. Free quotes on new automation.'
    },
    metaDescription: {
      en: 'Gate automation in Auckland: swing and sliding gate motors and barrier arms installed and commissioned for homes and businesses. Free quotes.'
    },
    body: {
      en: [
        'We assess your site, recommend the right motor and accessories for the gate you have, then install and commission the system and show you how to use it.',
        'Residential, commercial and industrial. Swing gates, sliding gates and barrier arms, from a single driveway to a site entrance that opens hundreds of times a day.'
      ]
    },
    includes: {
      en: [
        'Free site visit and quote',
        'Motor sized to the gate',
        'Safety beams and remotes',
        'Commissioning and handover'
      ]
    },
    keywords: [
      'gate automation Auckland',
      'automatic gate installation',
      'sliding gate motor',
      'swing gate motor',
      'barrier arms'
    ],
    photos: ['kohimarama-gate-motor', 'slatted-gate-modern-home', 'kohimarama-sliding-gate'],
    faqs: [
      {
        question: { en: 'Can you automate the gate I already have?' },
        answer: {
          en: 'Usually, yes. We check the gate runs freely, the hinges or track are sound and there is power nearby, then recommend a motor that suits its size and weight.'
        }
      },
      {
        question: { en: 'Do you charge for the quote?' },
        answer: { en: 'No. Quotes are free for new gates and new gate automation.' }
      }
    ]
  },
  {
    slug: 'gate-repairs',
    name: { en: 'Gate repairs' },
    statement: { en: 'Repairs, all major brands' },
    lead: { en: 'Motors, boards, remotes and safety beams repaired, all major brands, across Auckland.' },
    seoTitle: { en: 'Gate Repairs Auckland' },
    summary: {
      en: 'Gate not opening, stopping halfway or making noise? We diagnose and repair motors, control boards, remotes, safety beams and gate hardware for all major brands across Auckland.'
    },
    metaDescription: {
      en: 'Gate repairs across Auckland: motors, control boards, remotes, safety beams and hardware, for all major brands. Call 0800 860 501.'
    },
    body: {
      en: [
        'Our technicians repair what is already on your gate: Centurion, FAAC, CAME, BFT, Nice, Roger and every other major brand.',
        'We find the fault, explain it in plain words, and fix it properly, so the gate keeps working long after we leave.'
      ]
    },
    includes: {
      en: [
        'Motors and gearboxes',
        'Control boards',
        'Remotes and receivers',
        'Safety beams',
        'Tracks, wheels and hinges'
      ]
    },
    keywords: ['gate repairs Auckland', 'gate motor repair', 'automatic gate not working'],
    photos: ['epsom-gate-detail', 'freemans-bay-control-board', 'freemans-bay-gate-wheel'],
    faqs: [
      {
        question: { en: 'Do you repair any brand?' },
        answer: {
          en: 'We repair and service all major gate and motor brands, with a fast response after first contact.'
        }
      },
      {
        question: { en: 'How much does a repair cost?' },
        answer: {
          en: 'Repairs and servicing are charged per job. We tell you what we found and what it will take before we go ahead.'
        }
      }
    ]
  },
  {
    slug: 'gate-motors',
    name: { en: 'Gate motors, supply & replacement' },
    statement: { en: 'Motors supplied and replaced' },
    lead: { en: 'Failed or worn-out motor? We supply and fit a replacement sized to your gate.' },
    seoTitle: { en: 'Gate Motor Replacement Auckland' },
    summary: {
      en: 'Old or failed motor? We supply and install quality gate motors, batteries and spare parts, and upgrade older systems to modern, reliable automation.'
    },
    metaDescription: {
      en: 'Gate motor replacement in Auckland: quality motors, batteries and spare parts supplied and installed, and older systems upgraded.'
    },
    body: {
      en: [
        'When a motor is beyond repair, or parts are no longer made, we replace it with one sized to your gate and wire it to the safety devices you already have where they are sound.',
        'We also supply batteries, remotes and spare parts, and upgrade older systems to modern controllers.'
      ]
    },
    includes: { en: ['Motor replacement', 'Batteries and backup', 'Spare parts', 'System upgrades'] },
    keywords: ['gate motor replacement', 'gate motor Auckland'],
    photos: ['everglade-gate-motor', 'kohimarama-gate-motor', 'white-sliding-gate'],
    faqs: [
      {
        question: { en: 'Repair or replace?' },
        answer: {
          en: 'We repair first where it makes sense. If the motor is worn out or parts are unavailable, we say so and quote a replacement.'
        }
      }
    ]
  },
  {
    slug: 'gate-maintenance',
    name: { en: 'Servicing & maintenance' },
    statement: { en: 'Serviced every six months' },
    lead: { en: 'Inspection, maintenance and a written report, every six months.' },
    seoTitle: { en: 'Gate Servicing & Maintenance Auckland' },
    summary: {
      en: 'Regular servicing keeps your gate safe and extends its life. Scheduled inspection, maintenance and report (IMR) for homes, commercial and industrial sites.'
    },
    metaDescription: {
      en: 'Gate servicing and maintenance in Auckland: scheduled inspection, maintenance and report (IMR) for homes, commercial and industrial sites.'
    },
    body: {
      en: [
        'An IMR visit is an Inspection, Maintenance and Report: we check the motor, the safety devices and the gate itself, adjust and lubricate what needs it, and leave you a written report.',
        'We recommend a service every six months, or at least once a year. High-use commercial and industrial gates need it more often.'
      ]
    },
    includes: { en: ['Inspection', 'Maintenance', 'Written report', 'Service plans'] },
    keywords: ['gate servicing', 'gate maintenance Auckland'],
    photos: ['everglade-school-gate', 'freemans-bay-gate-wheel', 'papakura-gate'],
    faqs: [
      {
        question: { en: 'How often should my gate be serviced?' },
        answer: {
          en: 'Every six months, or at least once a year. High-use commercial and industrial gates need it more often.'
        }
      }
    ]
  },
  {
    slug: 'intercom-access-control',
    name: { en: 'Intercoms & access control' },
    statement: { en: 'Intercoms and phone control' },
    lead: { en: 'Video intercoms, keypads and phone control, so you can open the gate from anywhere.' },
    seoTitle: { en: 'Gate Intercoms & Access Control Auckland' },
    summary: {
      en: 'Video intercoms, keypads, GSM and phone or app control, and smart-home integration, so you can open your gate from anywhere.'
    },
    metaDescription: {
      en: 'Gate intercoms and access control in Auckland: video intercoms, keypads, GSM and app control, installed and connected to your gate.'
    },
    body: {
      en: [
        'See who is at the gate and let them in from your phone. We install video intercoms, keypads, card and fob readers, and GSM or app controllers.',
        'We work with Aiphone, Panasonic, 2N, Akuvox, Fermax, Videx and AES, and connect them to the motor you already have.'
      ]
    },
    includes: { en: ['Video intercoms', 'Keypads and fobs', 'GSM and app control', 'Smart-home integration'] },
    keywords: ['gate intercom Auckland', 'access control', 'GSM gate opener', 'smart gate'],
    photos: ['video-intercom-keypad', 'intercom-panel', 'keypad-remotes'],
    faqs: [
      {
        question: { en: 'Can I open my gate from my phone?' },
        answer: { en: 'Yes. We install GSM and app-based controllers and smart-home integrations.' }
      }
    ]
  },
  {
    slug: 'automatic-gates-fabrication',
    name: { en: 'Custom gates & fences' },
    statement: { en: 'Custom gates, built to suit' },
    lead: { en: 'Aluminium and steel gates designed with you, then installed and automated by us.' },
    seoTitle: { en: 'Custom Gates Auckland' },
    summary: {
      en: 'Aluminium and steel gates designed to suit your property, built by our trusted fabrication partner and installed and automated by Innertech.'
    },
    metaDescription: {
      en: 'Custom aluminium and steel gates in Auckland, designed to suit your property, built by our fabrication partner, installed and automated by us.'
    },
    body: {
      en: [
        'We design the gate with you, measure the site, and have it built by our trusted fabrication partner in aluminium or steel.',
        'Our team then installs, automates and commissions it. One company from first measurement to final handover.'
      ]
    },
    includes: { en: ['Design and measure', 'Aluminium or steel', 'Installation', 'Automation'] },
    keywords: ['custom gates Auckland', 'aluminium gates', 'steel gates'],
    photos: ['slatted-gate-coastal-home', 'bombay-swing-gate', 'everglade-gate-fabrication'],
    faqs: [
      {
        question: { en: 'Do you need a deposit?' },
        answer: { en: 'Yes, a 50% deposit on new installations and custom gates.' }
      }
    ]
  },
  {
    slug: 'commercial-industrial-gates',
    name: { en: 'Commercial & industrial' },
    statement: { en: 'Sites, schools and body corporates' },
    lead: { en: 'Gates, barrier arms and access control for sites, schools and body corporates.' },
    seoTitle: { en: 'Commercial Gates Auckland' },
    summary: {
      en: 'Sliding gates, barrier arms, turnstiles, access control and maintenance agreements for businesses, body corporates and property managers, with priority response for service-agreement clients.'
    },
    metaDescription: {
      en: 'Commercial and industrial gates in Auckland: sliding gates, barrier arms, turnstiles, access control and maintenance agreements.'
    },
    body: {
      en: [
        'Schools, apartment buildings, yards and commercial sites need gates that open hundreds of times a day and stay safe while they do.',
        'We install and maintain sliding gates, barrier arms, turnstiles and access control, and give service-agreement clients priority response.'
      ]
    },
    includes: { en: ['Sliding gates', 'Barrier arms', 'Turnstiles', 'Maintenance agreements'] },
    keywords: ['commercial gates Auckland', 'barrier arm', 'property manager gate service'],
    photos: ['everglade-school-carpark', 'apartment-pedestrian-gate', 'mangere-pedestrian-gate'],
    faqs: [
      {
        question: { en: 'Do you offer maintenance agreements?' },
        answer: {
          en: 'Yes. Commercial and body-corporate clients on a service agreement get scheduled IMR visits and priority response.'
        }
      }
    ]
  }
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

// Service pages live at the root (/gate-repairs), the URLs the Google Ads brief asks for.
export const servicePath = (slug: string) => `/${slug}`;
