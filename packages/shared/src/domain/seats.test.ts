import { describe, expect, it } from 'vitest';
import { availableSeats, isFull, unexpiredPending } from './seats';

const startAt = new Date('2027-01-10T10:00:00.000Z');
const justBefore = new Date('2027-01-10T09:59:59.999Z');
const event = { capacity: 10, approvedCount: 6, pendingCount: 4, startAt, cancelledAt: null };

describe('seat helpers', () => {
  it('pending requests hold a seat until the event starts', () => {
    expect(unexpiredPending(event, justBefore)).toBe(4);
    expect(availableSeats(event, justBefore)).toBe(0);
    expect(isFull(event, justBefore)).toBe(true);
  });

  it('expired requests hold no seat, exactly from the start', () => {
    expect(unexpiredPending(event, startAt)).toBe(0);
    expect(availableSeats(event, startAt)).toBe(4);
    expect(isFull(event, startAt)).toBe(false);
  });

  it('a cancelled event has no pending requests', () => {
    expect(unexpiredPending({ ...event, cancelledAt: justBefore }, justBefore)).toBe(0);
  });
});
