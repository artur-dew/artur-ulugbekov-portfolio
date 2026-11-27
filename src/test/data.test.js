import { projects } from '../data/projects.js';
import { skillGroups } from '../data/skills.js';
import { site } from '../data/site.js';

describe('data files', () => {
  it('features Education ERP with its repository, demo and screenshots', () => {
    const erp = projects.find((p) => p.id === 'educationErp');
    expect(erp.featured).toBe(true);
    expect(erp.github).toBe('https://github.com/artur-dew/education_erp');
    expect(erp.demo).toBe('https://erpeducation.netlify.app');
    expect(erp.screenshots).toEqual([
      '/screenshots/dashboard.png',
      '/screenshots/students.png',
      '/screenshots/payments.png',
    ]);
  });

  it('shows no invented skill levels', () => {
    expect(skillGroups.flatMap((g) => g.items).filter((s) => s.level)).toEqual([]);
  });

  it('uses the verified GitHub profile', () => {
    expect(site.github).toBe('https://github.com/artur-dew');
  });
});
