import { describe, expect, it } from 'vitest';
import { loginSchema, passwordSchema, signupSchema } from './auth';

const signup = {
  name: 'Arun Rao',
  email: 'Arun@Demo.Test',
  password: 'Passw0rd',
  role: 'PARTICIPANT',
};

describe('signupSchema', () => {
  it('lower-cases the email and treats blank optional fields as not given', () => {
    const result = signupSchema.parse({ ...signup, phone: '', organization: '  ' });
    expect(result.email).toBe('arun@demo.test');
    expect(result.phone).toBeUndefined();
    expect(result.organization).toBeUndefined();
  });

  it('checks optional fields when they are given', () => {
    expect(signupSchema.safeParse({ ...signup, phone: '123' }).success).toBe(false);
    expect(signupSchema.parse({ ...signup, phone: '98765 43210' }).phone).toBe('9876543210');
  });

  it('rejects an unknown role and an invalid email', () => {
    expect(signupSchema.safeParse({ ...signup, role: 'ADMIN' }).success).toBe(false);
    expect(signupSchema.safeParse({ ...signup, email: 'arun@' }).success).toBe(false);
  });
});

describe('T-AUTH-5 (unit part): password rules', () => {
  it.each([
    ['7 characters', 'abcdef1', false],
    ['8 characters', 'abcdefg1', true],
    ['72 characters', `a${'1'.repeat(71)}`, true],
    ['73 characters', `a${'1'.repeat(72)}`, false],
    ['no digit', 'abcdefgh', false],
    ['no letter', '12345678', false],
  ])('%s', (_case, password, valid) => {
    expect(passwordSchema.safeParse(password).success).toBe(valid);
  });
});

describe('loginSchema', () => {
  it('accepts any non-empty password, and an invalid time zone never blocks a login', () => {
    const input = { email: 'a@demo.test', password: 'x', timeZone: 'Nope' };
    expect(loginSchema.parse(input).timeZone).toBeUndefined();
    expect(loginSchema.safeParse({ ...input, password: '' }).success).toBe(false);
  });
});
