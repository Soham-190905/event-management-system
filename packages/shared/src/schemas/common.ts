import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(12),
});

export const sortOrderSchema = z.enum(['asc', 'desc']);
export type SortOrder = z.infer<typeof sortOrderSchema>;

export const idParamSchema = z.object({ id: z.uuid() });

/** Turns a query value such as `UPCOMING,ONGOING` into a checked list. */
export const csvListSchema = <const T extends readonly [string, ...string[]]>(values: T) =>
  z
    .string()
    .transform((list) =>
      list
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.enum(values)));

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address').max(255));

export const phoneSchema = z
  .string()
  .transform((phone) => phone.replace(/[\s-]/g, ''))
  .pipe(z.string().regex(/^\+?[0-9]{10,15}$/, 'Enter a valid phone number (10 to 15 digits)'));

export const organizationSchema = z.string().trim().min(2).max(150);
export const designationSchema = z.string().trim().min(2).max(100);

/** Forms send an empty string for a field that was left blank. */
export const blankToUndefined = z
  .string()
  .optional()
  .transform((value) => value?.trim() || undefined);

function isIanaTimeZone(value: string): boolean {
  if (/^[+-]/.test(value)) return false; // Intl also accepts offsets such as +05:30
  try {
    new Intl.DateTimeFormat('en', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

/** An invalid zone is ignored instead of rejected, so it can never block a login. */
export const ianaTimeZoneSchema = z
  .string()
  .max(64)
  .refine(isIanaTimeZone)
  .optional()
  .catch(undefined);
