import type { Localized } from '@/lib/localized';

// Section 9 of the client brief. Warranty wording is pending Innertech's confirmation.
export const faqs: { question: Localized; answer: Localized }[] = [
  {
    question: { en: 'Do you charge for quotes?' },
    answer: { en: 'Quotes are free for new gates and new gate automation. Repairs and servicing are charged per job.' }
  },
  {
    question: { en: 'Which areas do you cover?' },
    answer: { en: 'All of Auckland, from Orewa and Silverdale to Drury and Pukekohe.' }
  },
  {
    question: { en: 'Do you repair any brand?' },
    answer: { en: 'We repair and service all major gate and motor brands, with a fast response after first contact.' }
  },
  {
    question: { en: 'Can I open my gate from my phone?' },
    answer: { en: 'Yes. We install GSM and app-based controllers and smart-home integrations.' }
  },
  {
    question: { en: 'How often should my gate be serviced?' },
    answer: {
      en: 'Every six months, or at least once a year. High-use commercial and industrial gates need it more often.'
    }
  },
  {
    question: { en: 'Do you offer a warranty?' },
    answer: { en: 'Yes. Warranty terms are set out in our Terms and Conditions of Trade.' }
  },
  {
    question: { en: 'Do you need a deposit?' },
    answer: { en: 'Yes, a 50% deposit on new installations and custom gates.' }
  }
];
