import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../i18n/index.js';
import App from '../App.jsx';

beforeEach(async () => {
  window.localStorage.clear();
  await i18n.changeLanguage('en');
});

describe('App', () => {
  it('renders every section and the featured project', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'ARTUR ULUGBEKOV' })).toBeInTheDocument();
    ['About me', 'Skills', 'Projects', 'Experience', 'Services', 'Contact'].forEach((name) =>
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument());
    expect(screen.getAllByRole('heading', { level: 3, name: 'Education ERP' })).toHaveLength(2);
  });

  it('switches language, persists it and updates the document', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: 'RU' })[0]);
    expect(document.documentElement.lang).toBe('ru');
    expect(window.localStorage.getItem('lang')).toBe('ru');
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toContain('разработчик');
    await user.click(screen.getAllByRole('button', { name: 'UZ' })[0]);
    expect(screen.getByRole('heading', { level: 2, name: 'Loyihalar' })).toBeInTheDocument();
  });

  it('shows the GitHub profile and Education ERP repository links safely', () => {
    render(<App />);
    const links = screen.getAllByRole('link').filter((a) => a.href.includes('github.com'));
    expect(links.some((a) => a.href === 'https://github.com/artur-dew')).toBe(true);
    expect(links.some((a) => a.href === 'https://github.com/artur-dew/education_erp')).toBe(true);
    links.forEach((a) => {
      expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
  });

  it('shows contact links without a message form', () => {
    render(<App />);
    expect(document.querySelector('form')).toBeNull();
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === 'https://github.com/artur-dew')).toBe(true);
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === 'mailto:ulugbekovartur2211@gmail.com')).toBe(true);
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === 'https://t.me/artur6o6')).toBe(true);
  });

  it('toggles the mobile menu', async () => {
    const user = userEvent.setup();
    render(<App />);
    const btn = screen.getByRole('button', { name: 'Open menu' });
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });
});
