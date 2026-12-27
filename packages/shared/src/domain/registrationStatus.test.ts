import { describe, expect, it } from 'vitest';
import { REGISTRATION_STATUSES } from '../enums';
import { effectiveRegistrationStatus, holdsSeat } from './registrationStatus';

const startAt = new Date('2027-01-10T10:00:00.000Z');
const justBefore = new Date('2027-01-10T09:59:59.999Z');

describe('effectiveRegistrationStatus', () => {
  it('T-APR-4 (unit part): a pending request expires exactly at the start', () => {
    expect(effectiveRegistrationStatus('PENDING', startAt, justBefore)).toBe('PENDING');
    expect(effectiveRegistrationStatus('PENDING', startAt, startAt)).toBe('EXPIRED');
  });

  it('keeps every decided status after the start', () => {
    for (const status of REGISTRATION_STATUSES.filter((s) => s !== 'PENDING')) {
      expect(effectiveRegistrationStatus(status, startAt, startAt)).toBe(status);
    }
  });
});

describe('holdsSeat', () => {
  it.each([
    ['PENDING', true, false],
    ['APPROVED', true, true],
    ['REJECTED', false, false],
    ['CANCELLED', false, false],
  ] as const)('%s: %s before the start, %s from the start', (status, before, from) => {
    expect(holdsSeat(status, startAt, justBefore)).toBe(before);
    expect(holdsSeat(status, startAt, startAt)).toBe(from);
  });
});
