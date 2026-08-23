import type { BlogPost } from './posts';

export interface WritingDay {
  date: string;
  count: number;
  posts: BlogPost[];
}

export interface HeatmapCell extends WritingDay {
  inYear: boolean;
  level: 0 | 1 | 2 | 3 | 4;
}

function getDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${value('year')}-${value('month')}-${value('day')}`;
}

export function buildWritingDays(posts: BlogPost[], year: number): WritingDay[] {
  const grouped = new Map<string, BlogPost[]>();

  for (const post of posts) {
    if (post.draft) continue;
    const date = getDateKey(post.publishedAt);
    if (!date.startsWith(`${year}-`)) continue;
    grouped.set(date, [...(grouped.get(date) ?? []), post]);
  }

  return [...grouped.entries()]
    .toSorted(([left], [right]) => left.localeCompare(right))
    .map(([date, entries]) => ({ date, count: entries.length, posts: entries }));
}

export function getHeatLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
}

export function buildYearCells(year: number, writingDays: WritingDay[]): HeatmapCell[] {
  const first = new Date(Date.UTC(year, 0, 1));
  const last = new Date(Date.UTC(year, 11, 31));
  const start = new Date(first);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const end = new Date(last);
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));
  const indexed = new Map(writingDays.map((day) => [day.date, day]));
  const cells: HeatmapCell[] = [];

  for (const cursor = new Date(start); cursor <= end; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10);
    const writing = indexed.get(date);
    const count = writing?.count ?? 0;
    cells.push({
      date,
      count,
      posts: writing?.posts ?? [],
      inYear: cursor.getUTCFullYear() === year,
      level: getHeatLevel(count),
    });
  }

  return cells;
}
