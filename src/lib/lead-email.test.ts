import { leadEmail } from './lead-email';

const lead = {
  name: 'Sam <b>Taylor</b>',
  phone: '021 123 4567',
  email: 'sam@example.co.nz',
  suburb: 'Remuera',
  service: 'gate-repairs',
  message: 'Gate stops halfway',
  formName: 'quote_request',
  page: '/contact-us',
  locale: 'en',
  clickIds: { gclid: 'TEST123' }
};

describe('leadEmail', () => {
  it('should include the gclid in the enquiry email', () => {
    const email = leadEmail(lead);

    expect(email.text).toContain('gclid: TEST123');
    expect(email.html).toContain('TEST123');
  });

  it('should escape what the visitor typed in the HTML version', () => {
    const email = leadEmail(lead);

    expect(email.html).toContain('Sam &lt;b&gt;Taylor&lt;/b&gt;');
  });
});
