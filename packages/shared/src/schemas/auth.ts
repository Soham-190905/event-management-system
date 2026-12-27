import { z } from 'zod';
import { ROLES } from '../enums';
import {
  blankToUndefined,
  designationSchema,
  emailSchema,
  ianaTimeZoneSchema,
  organizationSchema,
  phoneSchema,
} from './common';

export const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters')
  .max(72, 'Use at most 72 characters') // bcrypt's input limit
  .regex(/\p{L}/u, 'Use at least one letter')
  .regex(/[0-9]/, 'Use at least one digit');

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(ROLES),
  phone: blankToUndefined.pipe(phoneSchema.optional()),
  organization: blankToUndefined.pipe(organizationSchema.optional()),
  designation: blankToUndefined.pipe(designationSchema.optional()),
  timeZone: ianaTimeZoneSchema,
});
export type SignupInput = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password'),
  timeZone: ianaTimeZoneSchema,
});
export type LoginInput = z.infer<typeof loginSchema>;
