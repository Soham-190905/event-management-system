import type { EventStatus } from '../enums';

export interface EventTiming {
  startAt: Date;
  endAt: Date;
  cancelledAt: Date | null;
}

export function deriveEventStatus(event: EventTiming, now: Date): EventStatus {
  if (event.cancelledAt !== null) return 'CANCELLED';
  if (now < event.startAt) return 'UPCOMING';
  if (now <= event.endAt) return 'ONGOING';
  return 'COMPLETED';
}
