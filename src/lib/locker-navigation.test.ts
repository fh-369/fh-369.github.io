import { describe, expect, it } from 'vitest';
import { LOCKER_HOTSPOTS } from './locker-navigation';

describe('LOCKER_HOTSPOTS', () => {
  it('为首页的核心物件提供唯一且可访问的站内入口', () => {
    expect(LOCKER_HOTSPOTS.map(({ id }) => id)).toEqual([
      'portrait',
      'books',
      'laptop',
      'calendar',
      'tags',
    ]);
    expect(new Set(LOCKER_HOTSPOTS.map(({ href }) => href)).size).toBe(5);
    expect(LOCKER_HOTSPOTS.every(({ label, hint }) => label && hint)).toBe(true);
  });
});
