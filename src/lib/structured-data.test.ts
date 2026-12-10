import { services } from '@/data/services';

import { businessSchema, faqSchema, serviceSchema } from './structured-data';

describe('businessSchema', () => {
  it('should identify the business without publishing a street address', () => {
    const schema = businessSchema('en');

    expect(schema).toMatchObject({
      '@type': 'HomeAndConstructionBusiness',
      legalName: 'Innertech Ltd',
      identifier: { propertyID: 'NZBN', value: '9429034413647' },
      address: { addressLocality: 'Auckland', addressCountry: 'NZ' }
    });
    expect(schema.address).not.toHaveProperty('streetAddress');
  });

  it('should list the opening hours and every phone number', () => {
    const schema = businessSchema('en');

    expect(schema.openingHoursSpecification).toMatchObject({ opens: '08:00', closes: '16:30' });
    expect(schema.contactPoint).toHaveLength(4);
  });
});

describe('serviceSchema', () => {
  it('should point the service at the business and its own page', () => {
    const schema = serviceSchema(services[0], 'es');

    expect(schema).toMatchObject({
      '@type': 'Service',
      provider: { '@id': 'https://www.innertech.co.nz/#business' },
      url: `https://www.innertech.co.nz/es/services/${services[0].slug}`
    });
  });
});

describe('faqSchema', () => {
  it('should turn each question into a Question with its answer', () => {
    const schema = faqSchema([{ question: 'Do you charge for quotes?', answer: 'No.' }]);

    expect(schema.mainEntity).toEqual([
      { '@type': 'Question', name: 'Do you charge for quotes?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } }
    ]);
  });
});
