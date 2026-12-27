export const ERROR_HTTP_STATUS = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  INVALID_CREDENTIALS: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  EMAIL_ALREADY_EXISTS: 409,
  DUPLICATE_REGISTRATION: 409,
  REGISTRATION_REJECTED: 409,
  EVENT_TIME_CONFLICT: 409,
  EVENT_FULL: 409,
  EVENT_NOT_OPEN: 409,
  EVENT_NOT_EDITABLE: 409,
  EVENT_NOT_CANCELLABLE: 409,
  EVENT_HAS_ACTIVE_REGISTRATIONS: 409,
  CAPACITY_BELOW_ACTIVE_REGISTRATIONS: 409,
  REGISTRATION_NOT_PENDING: 409,
  REGISTRATION_NOT_CANCELLABLE: 409,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
} as const;

export type ErrorCode = keyof typeof ERROR_HTTP_STATUS;

export const DEFAULT_MESSAGES: Record<ErrorCode, string> = {
  VALIDATION_ERROR: 'Some fields are invalid',
  UNAUTHENTICATED: 'Please log in to continue',
  INVALID_CREDENTIALS: 'Invalid email or password',
  FORBIDDEN: "You don't have permission to do this",
  NOT_FOUND: 'Not found',
  CONFLICT: 'The data was changed at the same time. Please try again',
  EMAIL_ALREADY_EXISTS: 'An account with this email already exists',
  DUPLICATE_REGISTRATION: "You're already registered for this event",
  REGISTRATION_REJECTED: 'Your registration for this event was rejected',
  EVENT_TIME_CONFLICT: 'This event overlaps with another event',
  EVENT_FULL: 'This event is full',
  EVENT_NOT_OPEN: 'This event is not open for registration',
  EVENT_NOT_EDITABLE: "This event can't be edited anymore",
  EVENT_NOT_CANCELLABLE: "This event can't be cancelled",
  EVENT_HAS_ACTIVE_REGISTRATIONS: 'This event has registrations',
  CAPACITY_BELOW_ACTIVE_REGISTRATIONS: "Capacity can't be lower than the number of seats in use",
  REGISTRATION_NOT_PENDING: 'This registration is no longer pending',
  REGISTRATION_NOT_CANCELLABLE: "This registration can't be cancelled",
  RATE_LIMITED: 'Too many attempts. Please try again in a minute',
  INTERNAL_ERROR: 'Something went wrong. Please try again',
};

export type FieldErrors = { field: string; message: string }[];
export type ConflictDetails = {
  conflicts: { eventId: string; name: string; startAt: string; endAt: string }[];
};

export interface ApiErrorBody {
  error: {
    code: ErrorCode;
    message: string;
    details?: FieldErrors | ConflictDetails;
    requestId?: string;
  };
}
