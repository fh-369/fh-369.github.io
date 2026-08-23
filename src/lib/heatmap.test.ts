import { describe, expect, it } from 'vitest';
import { buildWritingDays, buildYearCells, getHeatLevel } from './heatmap';
import type { BlogPost } from './posts';

const post = (id: string, date: string, draft = false): BlogPost => ({
  id,
  title: id,
  description: '',
  publishedAt: new Date(`${date}T08:00:00+08:00`),
  category: '生活随笔',
  tags: [],
  draft,
});

describe('buildWritingDays', () => {
  it('按发布日期合并同一天的文章并排除草稿', () => {
    const days = buildWritingDays([
      post('one', '2026-08-20'),
      post('two', '2026-08-20'),
      post('draft', '2026-08-20', true),
      post('other-year', '2025-08-20'),
    ], 2026);

    expect(days).toHaveLength(1);
    expect(days[0]).toMatchObject({ date: '2026-08-20', count: 2 });
    expect(days[0].posts.map(({ id }) => id)).toEqual(['one', 'two']);
  });
});

describe('getHeatLevel', () => {
  it.each([
    [0, 0],
    [1, 1],
    [2, 2],
    [3, 3],
    [5, 4],
  ])('将 %i 篇文章映射为 %i 级亮度', (count, expected) => {
    expect(getHeatLevel(count)).toBe(expected);
  });
});

describe('buildYearCells', () => {
  it('生成以周日开始、周六结束的完整年度网格', () => {
    const days = buildWritingDays([post('first', '2026-01-01')], 2026);
    const cells = buildYearCells(2026, days);

    expect(cells.length % 7).toBe(0);
    expect(cells[0].date).toBe('2025-12-28');
    expect(cells.at(-1)?.date).toBe('2027-01-02');
    expect(cells.find(({ date }) => date === '2026-01-01')?.count).toBe(1);
    expect(cells.find(({ date }) => date === '2025-12-31')?.inYear).toBe(false);
  });
});
