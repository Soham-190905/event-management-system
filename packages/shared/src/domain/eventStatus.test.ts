import { describe, expect, it } from 'vitest';
import { deriveEventStatus } from './eventStatus';

const event = {
  startAt: new Date('2027-01-10T10:00:00.000Z'),
  endAt: new Date('2027-01-10T12:00:00.000Z'),
  cancelledAt: null,
};

describe('deriveEventStatus', () => {
  it.each([
    ['1 ms before the start', '2027-01-10T09:59:59.999Z', 'UPCOMING'],
    ['exactly at the start', '2027-01-10T10:00:00.000Z', 'ONGOING'],
    ['exactly at the end', '2027-01-10T12:00:00.000Z', 'ONGOING'],
    ['1 ms after the end', '2027-01-10T12:00:00.001Z', 'COMPLETED'],
  ])('%s', (_when, now, expected) => {
    expect(deriveEventStatus(event, new Date(now))).toBe(expected);
  });

  it('is cancelled whatever the time is', () => {
    const cancelled = { ...event, cancelledAt: new Date('2027-01-01T00:00:00.000Z') };
    for (const now of ['2027-01-05', '2027-01-10T11:00:00Z', '2027-02-01']) {
      expect(deriveEventStatus(cancelled, new Date(now))).toBe('CANCELLED');
    }
  });
});
