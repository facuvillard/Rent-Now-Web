import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';
import { server } from './server';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());

// jsdom no lo implementa y react-big-calendar lo usa al tocar la agenda.
document.elementFromPoint = () => null;

// Cada test parte de una pantalla de escritorio.
const desktop = window.matchMedia;
afterEach(() => {
  window.matchMedia = desktop;
});
