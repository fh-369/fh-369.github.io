import { describe, expect, it } from 'vitest';
import { estimateReadingMinutes } from './reading';

describe('estimateReadingMinutes', () => {
  it('按中文字符与英文单词估算阅读时间并至少返回一分钟', () => {
    expect(estimateReadingMinutes('很短的一段话')).toBe(1);
    expect(estimateReadingMinutes('中'.repeat(800))).toBe(2);
    expect(estimateReadingMinutes(Array.from({ length: 400 }, () => 'word').join(' '))).toBe(2);
  });
});
