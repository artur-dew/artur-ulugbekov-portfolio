import { render, screen, within } from '@testing-library/react';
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
    expect(screen.getByRole('heading', { level: 2, name: 'Проекты' })).toBeInTheDocument();
    expect(window.localStorage.getItem('lang')).toBe('ru');
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toContain('разработчик');
    await user.click(screen.getAllByRole('button', { name: 'UZ' })[0]);
    expect(screen.getByRole('heading', { level: 2, name: 'Loyihalar' })).toBeInTheDocument();
  });

  it('points all GitHub links at the verified profile and opens them safely', () => {
    render(<App />);
    const links = screen.getAllByRole('link').filter((a) => a.href.includes('github.com'));
    expect(links.length).toBeGreaterThan(2);
    links.forEach((a) => {
      expect(a.href).toMatch(/^https:\/\/github\.com\/artur-dew\/?$/);
      expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
  });

  it('shows translated validation errors and no fake success', async () => {
    const user = userEvent.setup();
    render(<App />);
    const form = screen.getByRole('button', { name: 'Copy message' }).closest('form');
    await user.click(within(form).getByRole('button'));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Write a message.')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('is honest when email is not configured', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Your name'), 'Ann');
    await user.type(screen.getByLabelText('Your email'), 'ann@example.com');
    await user.type(screen.getByLabelText('Message'), 'Hello, I have a project for you.');
    await user.click(screen.getByRole('button', { name: 'Copy message' }));
    expect(await screen.findByText(/nothing was sent/)).toBeInTheDocument();
    expect(screen.getAllByText('Not added yet')).toHaveLength(2);
  });

  it('toggles the mobile menu', async () => {
    const user = userEvent.setup();
    render(<App />);
    const btn = screen.getByRole('button', { name: 'Open menu' });
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });
});
