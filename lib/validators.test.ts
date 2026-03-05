import { describe, it, expect } from 'vitest';
import { validateContactForm, isValidEmail } from './validators';

describe('isValidEmail', () => {
  it('accepts a standard email', () => {
    expect(isValidEmail('user@domain.com')).toBe(true);
  });

  it('rejects email without @', () => {
    expect(isValidEmail('userdomain.com')).toBe(false);
  });

  it('rejects email without domain part', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('rejects email without TLD', () => {
    expect(isValidEmail('user@domain')).toBe(false);
  });

  it('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('rejects whitespace-only string', () => {
    expect(isValidEmail('   ')).toBe(false);
  });

  it('trims surrounding whitespace before validating', () => {
    expect(isValidEmail('  user@domain.com  ')).toBe(true);
  });
});

describe('validateContactForm', () => {
  const validData = { name: 'Alex', email: 'alex@test.com', message: 'Hello!' };

  it('returns no errors for valid data', () => {
    expect(validateContactForm(validData)).toEqual({});
  });

  it('returns name error when name is empty', () => {
    const errors = validateContactForm({ ...validData, name: '' });
    expect(errors.name).toBe('El nombre es requerido');
    expect(errors.email).toBeUndefined();
    expect(errors.message).toBeUndefined();
  });

  it('returns name error when name is whitespace only', () => {
    const errors = validateContactForm({ ...validData, name: '   ' });
    expect(errors.name).toBe('El nombre es requerido');
  });

  it('returns email error when email is empty', () => {
    const errors = validateContactForm({ ...validData, email: '' });
    expect(errors.email).toBe('El correo electrónico es requerido');
  });

  it('returns email format error for invalid email', () => {
    const errors = validateContactForm({ ...validData, email: 'not-an-email' });
    expect(errors.email).toBe('Formato de correo electrónico inválido (ejemplo: usuario@dominio.com)');
  });

  it('returns message error when message is empty', () => {
    const errors = validateContactForm({ ...validData, message: '' });
    expect(errors.message).toBe('El mensaje es requerido');
  });

  it('returns errors for all empty fields', () => {
    const errors = validateContactForm({ name: '', email: '', message: '' });
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.message).toBeDefined();
  });
});
