export interface EventSeats {
  capacity: number;
  approvedCount: number;
  pendingCount: number;
  startAt: Date;
  cancelledAt: Date | null;
}

/** The stored pending count still includes expired requests, so readers must use this instead. */
export function unexpiredPending(
  event: Pick<EventSeats, 'pendingCount' | 'startAt' | 'cancelledAt'>,
  now: Date,
): number {
  return event.cancelledAt === null && now < event.startAt ? event.pendingCount : 0;
}

export function availableSeats(event: EventSeats, now: Date): number {
  return event.capacity - event.approvedCount - unexpiredPending(event, now);
}

export function isFull(event: EventSeats, now: Date): boolean {
  return availableSeats(event, now) === 0;
}
