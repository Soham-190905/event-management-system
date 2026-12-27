import { describe, expect, it } from 'vitest';
import { intervalsOverlap } from './schedule';

const at = (time: string) => new Date(`2027-01-10T${time}Z`);
const interval = (start: string, end: string) => ({ startAt: at(start), endAt: at(end) });
const base = interval('10:00:00.000', '12:00:00.000');

describe('T-CONF-1 (unit part): intervalsOverlap', () => {
  it.each([
    ['ends exactly at the start', interval('08:00:00.000', '10:00:00.000'), false],
    ['starts exactly at the end', interval('12:00:00.000', '13:00:00.000'), false],
    ['ends 1 ms after the start', interval('08:00:00.000', '10:00:00.001'), true],
    ['starts 1 ms before the end', interval('11:59:59.999', '13:00:00.000'), true],
    ['lies inside', interval('10:30:00.000', '11:00:00.000'), true],
    ['surrounds it', interval('09:00:00.000', '13:00:00.000'), true],
    ['is identical', base, true],
  ])('%s', (_case, other, expected) => {
    expect(intervalsOverlap(base, other)).toBe(expected);
    expect(intervalsOverlap(other, base)).toBe(expected);
  });
});
