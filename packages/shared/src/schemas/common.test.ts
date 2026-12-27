import { describe, expect, it } from 'vitest';
import { EVENT_STATUSES } from '../enums';
import {
  csvListSchema,
  ianaTimeZoneSchema,
  idParamSchema,
  paginationSchema,
  phoneSchema,
} from './common';

describe('common schemas', () => {
  it('pagination has defaults and converts query strings', () => {
    expect(paginationSchema.parse({})).toEqual({ page: 1, pageSize: 12 });
    expect(paginationSchema.parse({ page: '3', pageSize: '100' })).toEqual({
      page: 3,
      pageSize: 100,
    });
  });

  it.each([{ page: '0' }, { pageSize: '0' }, { pageSize: '101' }, { page: '1.5' }])(
    'pagination rejects %o',
    (query) => {
      expect(paginationSchema.safeParse(query).success).toBe(false);
    },
  );

  it('csv list accepts known values only', () => {
    const schema = csvListSchema(EVENT_STATUSES);
    expect(schema.parse('UPCOMING, ONGOING')).toEqual(['UPCOMING', 'ONGOING']);
    expect(schema.safeParse('UPCOMING,NOPE').success).toBe(false);
  });

  it('id must be a UUID', () => {
    expect(idParamSchema.safeParse({ id: '42' }).success).toBe(false);
    expect(idParamSchema.safeParse({ id: '3f0c1c1e-8a3b-4c55-9d43-0b6f7a1c2d3e' }).success).toBe(
      true,
    );
  });

  it('phone ignores spaces and dashes', () => {
    expect(phoneSchema.parse('+91 98765-43210')).toBe('+919876543210');
    expect(phoneSchema.safeParse('123456789').success).toBe(false);
    expect(phoneSchema.safeParse('98765abcde').success).toBe(false);
  });

  it('an invalid time zone is ignored', () => {
    expect(ianaTimeZoneSchema.parse('Asia/Kolkata')).toBe('Asia/Kolkata');
    for (const value of ['Mars/Base', '+05:30', '', 42, undefined]) {
      expect(ianaTimeZoneSchema.parse(value)).toBeUndefined();
    }
  });
});
