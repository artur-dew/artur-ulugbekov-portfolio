import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

let hasLocalStorage = false;

try {
  hasLocalStorage = Boolean(window.localStorage);
} catch {
  hasLocalStorage = false;
}

if (!hasLocalStorage) {
  const store = new Map();

  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => store.has(String(key)) ? store.get(String(key)) : null,
      setItem: (key, value) => store.set(String(key), String(value)),
      removeItem: (key) => store.delete(String(key)),
      clear: () => store.clear(),
      key: (index) => [...store.keys()][index] ?? null,
      get length() { return store.size; },
    },
  });
}

afterEach(cleanup);

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}

globalThis.IntersectionObserver = IO;

window.matchMedia = window.matchMedia || ((q) => ({
  matches: false,
  media: q,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  onchange: null,
  dispatchEvent() { return false; },
}));