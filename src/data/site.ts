export type PhoneNumber = {
  id: 'freephone' | 'office' | 'mobile' | 'afterHours';
  display: string;
  href: `tel:${string}`;
};

export const siteConfig = {
  url: 'https://www.innertech.co.nz',
  legalName: 'Innertech Ltd',
  tradingName: 'Innertech Gates',
  // Shown as text on every page: Google Ads requires the business to be identified in plain text.
  businessIdentity: 'Innertech Ltd, trading as Innertech Gates',
  nzbn: '9429034413647',
  // Founded in November 2005 (confirmed by Innertech).
  foundedYear: 2005,
  foundingDate: '2005-11',
  founder: 'Juan Dadah',
  email: 'service@innertech.co.nz',
  // Customer service: the mobile (the main number) and the freephone. Technical support: the office line
  // and the after-hours mobile, which also takes emergencies.
  phones: {
    freephone: { id: 'freephone', display: '0800 860 501', href: 'tel:+64800860501' },
    office: { id: 'office', display: '09 218 7975', href: 'tel:+6492187975' },
    mobile: { id: 'mobile', display: '021 860 547', href: 'tel:+6421860547' },
    afterHours: { id: 'afterHours', display: '021 860 501', href: 'tel:+6421860501' }
  } satisfies Record<PhoneNumber['id'], PhoneNumber>,
  // The physical address is intentionally not published.
  serviceArea: 'Auckland',
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '16:30'
  },
  // Google tag destinations from the Google Ads brief (public IDs, safe to ship in the page).
  google: {
    ads: 'AW-10971269365',
    analytics: 'G-1E9226CCXM'
  },
  // WhatsApp click-to-chat: the customer service mobile, in international format without + or spaces.
  whatsapp: {
    number: '6421860547',
    message: "Hi Innertech, I'd like help with my gate."
  },
  social: {
    facebook: 'https://www.facebook.com/innertechltd/',
    instagram: 'https://www.instagram.com/innertech.nz/',
    linkedin: 'https://www.linkedin.com/company/innertech-gates/posts/'
  },
  reviews: {
    google: { rating: 5, count: 8 },
    builderscrack: {
      count: 29,
      url: 'https://builderscrack.co.nz/tradies/242l617g/innertech-ltd'
    }
  }
} as const;

// The "Call now" number across the site: the customer service mobile.
export const mainPhone = siteConfig.phones.mobile;
