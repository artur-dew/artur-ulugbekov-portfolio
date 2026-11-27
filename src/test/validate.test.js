import { buildMailto, validateContact } from '../lib/validate.js';

describe('validateContact', () => {
  it('flags empty fields', () => {
    expect(validateContact({})).toEqual({ name: 'nameRequired', email: 'emailRequired', message: 'messageRequired' });
  });
  it('rejects bad emails and short messages', () => {
    expect(validateContact({ name: 'A', email: 'nope', message: 'short' })).toEqual({ email: 'emailInvalid', message: 'messageShort' });
  });
  it('accepts valid input', () => {
    expect(validateContact({ name: 'Ann', email: 'ann@example.com', message: 'Hello, I have a project.' })).toEqual({});
  });
  it('builds an encoded mailto link', () => {
    const url = buildMailto('me@example.com', 'Hi there', { name: 'Ann', email: 'ann@example.com', message: 'Hello & welcome' });
    expect(url.startsWith('mailto:me@example.com?subject=Hi%20there&body=')).toBe(true);
    expect(url).toContain('Hello%20%26%20welcome');
  });
});
