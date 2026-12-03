import type { Localized } from '@/lib/localized';

import type { PhotoId } from './media';

// Content for the "What is your gate doing?" checker. Written from common faults; Innertech to review.
export type Symptom = {
  id: string;
  label: Localized;
  causes: Localized<string[]>;
  remedy: Localized;
  service: string;
  // The picture on the symptom's card.
  photo: PhotoId;
};

export const symptoms: Symptom[] = [
  {
    id: 'wont-open',
    label: { en: 'It won’t open' },
    causes: {
      en: [
        'No power to the motor or a tripped breaker',
        'Flat battery in the remote or the backup battery',
        'Motor left in manual release'
      ]
    },
    remedy: {
      en: 'We test power, batteries and the control board, then fix the fault or replace the part on the spot where we can.'
    },
    service: 'gate-repairs',
    photo: 'kohimarama-gate-closed'
  },
  {
    id: 'stops-halfway',
    label: { en: 'It stops halfway' },
    causes: {
      en: [
        'Safety beam blocked or out of line',
        'Track or wheels dirty or worn',
        'Motor force or limits out of adjustment'
      ]
    },
    remedy: { en: 'We clean and align the beams, check the track and wheels, and reset the motor’s force and limits.' },
    service: 'gate-repairs',
    photo: 'epsom-sliding-gate'
  },
  {
    id: 'beeping',
    label: { en: 'The motor is beeping' },
    causes: {
      en: ['Backup battery failing', 'Mains power lost to the motor', 'A fault code from the controller']
    },
    remedy: {
      en: 'We read the controller’s fault code, test the battery and power supply, and replace what has failed.'
    },
    service: 'gate-motors',
    photo: 'everglade-gate-motor'
  },
  {
    id: 'remote',
    label: { en: 'The remote doesn’t work' },
    causes: { en: ['Flat remote battery', 'Remote lost from the receiver’s memory', 'Receiver or aerial fault'] },
    remedy: {
      en: 'We reprogram or replace remotes and receivers, and can add phone or keypad access while we are there.'
    },
    service: 'intercoms-access-control',
    photo: 'keypad-remotes'
  },
  {
    id: 'noisy',
    label: { en: 'It’s noisy or slow' },
    causes: { en: ['Worn wheels, rollers or hinges', 'Gear rack out of mesh', 'Motor gearbox wearing out'] },
    remedy: { en: 'A service usually sorts it: we adjust, lubricate and replace worn parts before they fail.' },
    service: 'servicing-maintenance',
    photo: 'freemans-bay-gate-wheel'
  },
  {
    id: 'damaged',
    label: { en: 'Something hit the gate' },
    causes: { en: ['Bent leaf or frame', 'Track or post knocked out of line', 'Motor mounting damaged'] },
    remedy: {
      en: 'We make it safe, straighten or replace what we can, and quote any new parts or panels through our fabrication partner.'
    },
    service: 'gate-repairs',
    photo: 'bombay-swing-gate'
  }
];
