import en from '../i18n/locales/en.js';
import ru from '../i18n/locales/ru.js';
import uz from '../i18n/locales/uz.js';

function flatten(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );
}
const base = flatten(en);

describe.each([['ru', ru], ['uz', uz]])('%s translation', (_, locale) => {
  const flat = flatten(locale);
  it('has exactly the same keys as English', () => {
    expect(flat.map(([k]) => k).sort()).toEqual(base.map(([k]) => k).sort());
  });
  it('has no empty strings', () => {
    expect(flat.filter(([, v]) => typeof v !== 'string' || !v.trim())).toEqual([]);
  });
  it('differs from English for user-facing text', () => {
    expect(locale.hero.intro).not.toBe(en.hero.intro);
    expect(locale.nav.projects).not.toBe(en.nav.projects);
  });
});
