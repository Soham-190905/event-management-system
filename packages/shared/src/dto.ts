import type {
  CancelReason,
  EffectiveRegistrationStatus,
  EventCategory,
  EventStatus,
  ReferralSource,
  RegistrationStatus,
  Role,
} from './enums';
import type { ConflictDetails } from './errors';

// All dates are ISO-8601 UTC strings.

export interface ApiResponse<T> {
  data: T;
}

export interface PageMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PageMeta;
}

export interface UserDto {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone: string | null;
  organization: string | null;
  designation: string | null;
  timeZone: string;
}

export interface AuthSessionDto {
  token: string;
  expiresAt: string;
  user: UserDto;
}

export type ConflictDto = ConflictDetails['conflicts'][number];

export interface EventDto {
  id: string;
  name: string;
  description: string;
  category: EventCategory;
  venue: string;
  startAt: string;
  endAt: string;
  capacity: number;
  requiresApproval: boolean;
  status: EventStatus;
  approvedRegistrations: number;
  /** Unexpired requests only, like `availableSeats` and `isFull`. */
  pendingRegistrations: number;
  availableSeats: number;
  isFull: boolean;
  cancelledAt: string | null;
  cancellationReason: string | null;
  organizer: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
}

/** `myRegistration` and `conflicts` are only sent to participants. */
export interface EventDetailsDto extends EventDto {
  myRegistration?: {
    id: string;
    status: RegistrationStatus;
    effectiveStatus: EffectiveRegistrationStatus;
  } | null;
  conflicts?: ConflictDto[];
}

export interface AffectedParticipantsDto {
  affectedParticipants: number;
}

export interface EventUpdateResponse extends ApiResponse<EventDto> {
  meta: AffectedParticipantsDto;
}

export interface RegistrationDto {
  id: string;
  eventId: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  designation: string;
  dietaryRequirements: string | null;
  accessibilityNeeds: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  referralSource: ReferralSource | null;
  notes: string | null;
  status: RegistrationStatus;
  effectiveStatus: EffectiveRegistrationStatus;
  registeredAt: string;
  decidedAt: string | null;
  rejectionReason: string | null;
  cancelledAt: string | null;
  cancelReason: CancelReason | null;
}

export interface MyRegistrationDto extends RegistrationDto {
  event: Pick<EventDto, 'id' | 'name' | 'startAt' | 'endAt' | 'venue' | 'status'>;
}

export interface OrganizerDashboardDto {
  stats: {
    totalEvents: number;
    upcoming: number;
    ongoing: number;
    completed: number;
    cancelled: number;
    totalRegistrations: number;
    approvedRegistrations: number;
    pendingRequests: number;
  };
  registrationsPerEvent: {
    eventId: string;
    name: string;
    approved: number;
    pending: number;
    capacity: number;
  }[];
  registrationsOverTime: { date: string; count: number }[];
  eventsByStatus: { status: EventStatus; count: number }[];
  upcomingEvents: EventDto[];
  eventsWithPending: { eventId: string; name: string; pending: number }[];
}

export interface UpcomingRegistrationDto {
  registrationId: string;
  status: RegistrationStatus;
  eventId: string;
  name: string;
  startAt: string;
  endAt: string;
  venue: string;
}

export interface ParticipantDashboardDto {
  stats: { upcoming: number; pending: number; attended: number; closed: number };
  upcomingRegistrations: UpcomingRegistrationDto[];
}

export type DashboardDto = OrganizerDashboardDto | ParticipantDashboardDto;
