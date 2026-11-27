// EDIT ME: central, non-translated site configuration.
// Email and Telegram come from environment variables (see .env.example)
// and stay empty until real details are provided.
const env = import.meta.env ?? {};

export const site = {
  name: 'ARTUR ULUGBEKOV',
  initials: 'AU',
  github: 'https://github.com/artur-dew',
  email: (env.VITE_CONTACT_EMAIL || '').trim(),
  telegram: (env.VITE_TELEGRAM_USERNAME || '').trim().replace(/^@/, ''),
};

export const navItems = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
