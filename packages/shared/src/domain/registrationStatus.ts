import type { EffectiveRegistrationStatus, RegistrationStatus } from '../enums';

/** A request that is still undecided when the event starts counts as expired. */
export function effectiveRegistrationStatus(
  status: RegistrationStatus,
  eventStartAt: Date,
  now: Date,
): EffectiveRegistrationStatus {
  return status === 'PENDING' && now >= eventStartAt ? 'EXPIRED' : status;
}

export function holdsSeat(status: RegistrationStatus, eventStartAt: Date, now: Date): boolean {
  const effective = effectiveRegistrationStatus(status, eventStartAt, now);
  return effective === 'APPROVED' || effective === 'PENDING';
}
