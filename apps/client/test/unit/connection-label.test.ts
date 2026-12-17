import {expect, it} from 'vitest';
import {connectionLabel} from '../../src/App';

it('distinguishes the checking, available and unavailable states in Hungarian', () => {
  expect(connectionLabel('checking')).toBe('Kapcsolat ellenőrzése…');
  expect(connectionLabel('available')).toBe('Az API elérhető.');
  expect(connectionLabel('unavailable')).toBe('Az API jelenleg nem érhető el.');
});
