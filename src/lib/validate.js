const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an object of error keys (see contact.errors in the locale files). Empty object = valid. */
export function validateContact({ name = '', email = '', message = '' }) {
  const errors = {};
  if (!name.trim()) errors.name = 'nameRequired';
  if (!email.trim()) errors.email = 'emailRequired';
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'emailInvalid';
  if (!message.trim()) errors.message = 'messageRequired';
  else if (message.trim().length < 10) errors.message = 'messageShort';
  return errors;
}

export function buildMailto(to, subject, { name, email, message }) {
  const body = `${message.trim()}\n\n${name.trim()} <${email.trim()}>`;
  return `mailto:${encodeURIComponent(to).replace('%40', '@')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
