import type { Localized } from '@/lib/localized';

// Section 9 of the client brief, plus the service pages' own questions that are not covered here.
// Warranty wording is pending Innertech's confirmation.
export const faqs: { question: Localized; answer: Localized }[] = [
  {
    question: { en: 'Do you charge for quotes?' },
    answer: { en: 'Quotes are free for new gates and new gate automation. Repairs and servicing are charged per job.' }
  },
  {
    question: { en: 'How much does a repair cost?' },
    answer: {
      en: 'Repairs and servicing are charged per job. We tell you what we found and what it will take before we go ahead.'
    }
  },
  {
    question: { en: 'Which areas do you cover?' },
    answer: { en: 'All of Auckland, from Orewa and Silverdale to Drury and Pukekohe.' }
  },
  {
    question: { en: 'Can you automate the gate I already have?' },
    answer: {
      en: 'Usually, yes. We check the gate runs freely, the hinges or track are sound and there is power nearby, then recommend a motor that suits its size and weight.'
    }
  },
  {
    question: { en: 'Do you repair any brand?' },
    answer: { en: 'We repair and service all major gate and motor brands, with a fast response after first contact.' }
  },
  {
    question: { en: 'Should I repair or replace my gate motor?' },
    answer: {
      en: 'We repair first where it makes sense. If the motor is worn out or parts are unavailable, we say so and quote a replacement.'
    }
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
    question: { en: 'Do you offer maintenance agreements?' },
    answer: {
      en: 'Yes. Commercial and body-corporate clients on a service agreement get scheduled IMR visits and priority response.'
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
