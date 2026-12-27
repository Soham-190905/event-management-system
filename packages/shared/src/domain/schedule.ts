export interface Interval {
  startAt: Date;
  endAt: Date;
}

/** Back-to-back intervals don't overlap. */
export function intervalsOverlap(a: Interval, b: Interval): boolean {
  return a.startAt < b.endAt && b.startAt < a.endAt;
}
