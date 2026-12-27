export const ROLES = ['ORGANIZER', 'PARTICIPANT'] as const;
export type Role = (typeof ROLES)[number];

export const EVENT_CATEGORIES = [
  'CONFERENCE',
  'WORKSHOP',
  'MEETUP',
  'WEBINAR',
  'HACKATHON',
  'SEMINAR',
  'SOCIAL',
  'OTHER',
] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export const EVENT_STATUSES = ['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED'] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

export const REGISTRATION_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'] as const;
export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

export const EFFECTIVE_REGISTRATION_STATUSES = [...REGISTRATION_STATUSES, 'EXPIRED'] as const;
export type EffectiveRegistrationStatus = (typeof EFFECTIVE_REGISTRATION_STATUSES)[number];

export const CANCEL_REASONS = ['BY_PARTICIPANT', 'BY_ORGANIZER', 'EVENT_CANCELLED'] as const;
export type CancelReason = (typeof CANCEL_REASONS)[number];

export const REFERRAL_SOURCES = [
  'SOCIAL_MEDIA',
  'FRIEND_COLLEAGUE',
  'EMAIL',
  'WEBSITE',
  'COLLEGE_COMPANY',
  'OTHER',
] as const;
export type ReferralSource = (typeof REFERRAL_SOURCES)[number];

export const EMAIL_TYPES = [
  'REGISTRATION_RECEIVED',
  'NEW_REGISTRATION_REQUEST',
  'REGISTRATION_CONFIRMED',
  'REGISTRATION_APPROVED',
  'REGISTRATION_REJECTED',
  'REGISTRATION_CANCELLED',
  'EVENT_CANCELLED',
  'EVENT_UPDATED',
  'EVENT_REMINDER',
] as const;
export type EmailType = (typeof EMAIL_TYPES)[number];

export const OUTBOX_STATUSES = ['PENDING', 'SENDING', 'SENT', 'FAILED', 'SKIPPED'] as const;
export type OutboxStatus = (typeof OUTBOX_STATUSES)[number];
