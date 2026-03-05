import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { validateContactForm, isValidEmail } from './validators';
import type { ContactFormData } from './data';

/**
 * Property 3: Validación del formulario de contacto
 *
 * For any ContactFormData, validateContactForm must:
 * - Return an error for each field that is empty or whitespace-only
 * - Return a format error for emails that don't match [something]@[something].[something]
 * - Return an empty errors object when all fields are valid
 *
 * Validates: Requirements 6.4, 6.5
 */

// --- Arbitraries ---

/** Non-empty, non-whitespace-only string */
const nonBlankString = fc
  .string({ minLength: 1 })
  .filter((s) => s.trim().length > 0);

/** A string that is either empty or only whitespace */
const blankString = fc.oneof(
  fc.constant(''),
  fc.constant('   '),
  fc.constant('\t'),
  fc.constant('\n'),
  fc.constant('  \t\n  '),
);

/** A structurally valid email: local@domain.tld */
const validEmail = fc
  .tuple(
    fc.string({ minLength: 1, maxLength: 15 }).filter((s) => /^[^\s@]+$/.test(s)),
    fc.string({ minLength: 1, maxLength: 10 }).filter((s) => /^[^\s@]+$/.test(s)),
    fc.string({ minLength: 1, maxLength: 6 }).filter((s) => /^[^\s@]+$/.test(s)),
  )
  .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

/** An email string that does NOT match the valid pattern */
const invalidEmail = fc
  .string({ minLength: 1 })
  .filter((s) => s.trim().length > 0 && !isValidEmail(s));

// --- Property tests ---

describe('Property 3: Contact form validation', () => {
  it('valid data always produces an empty errors object', () => {
    fc.assert(
      fc.property(
        nonBlankString,
        validEmail,
        nonBlankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors).toEqual({});
        },
      ),
      { numRuns: 100 },
    );
  });

  it('blank name always produces a name error', () => {
    fc.assert(
      fc.property(
        blankString,
        validEmail,
        nonBlankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors.name).toBeDefined();
          expect(errors.email).toBeUndefined();
          expect(errors.message).toBeUndefined();
        },
      ),
      { numRuns: 100 },
    );
  });

  it('blank email always produces an email error', () => {
    fc.assert(
      fc.property(
        nonBlankString,
        blankString,
        nonBlankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors.email).toBeDefined();
          expect(errors.name).toBeUndefined();
          expect(errors.message).toBeUndefined();
        },
      ),
      { numRuns: 100 },
    );
  });

  it('invalid (non-blank) email always produces an email format error', () => {
    fc.assert(
      fc.property(
        nonBlankString,
        invalidEmail,
        nonBlankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors.email).toBe(
            'Formato de correo electrónico inválido (ejemplo: usuario@dominio.com)',
          );
          expect(errors.name).toBeUndefined();
          expect(errors.message).toBeUndefined();
        },
      ),
      { numRuns: 100 },
    );
  });

  it('blank message always produces a message error', () => {
    fc.assert(
      fc.property(
        nonBlankString,
        validEmail,
        blankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors.message).toBeDefined();
          expect(errors.name).toBeUndefined();
          expect(errors.email).toBeUndefined();
        },
      ),
      { numRuns: 100 },
    );
  });

  it('all blank fields produce errors for every field', () => {
    fc.assert(
      fc.property(
        blankString,
        blankString,
        blankString,
        (name, email, message) => {
          const errors = validateContactForm({ name, email, message });
          expect(errors.name).toBeDefined();
          expect(errors.email).toBeDefined();
          expect(errors.message).toBeDefined();
        },
      ),
      { numRuns: 100 },
    );
  });

  it('errors correspond exactly to invalid fields (mixed combinations)', () => {
    const fieldArb = fc.oneof(
      nonBlankString.map((s) => ({ value: s, valid: true })),
      blankString.map((s) => ({ value: s, valid: false })),
    );

    const emailArb = fc.oneof(
      validEmail.map((s) => ({ value: s, valid: true })),
      blankString.map((s) => ({ value: s, valid: false })),
      invalidEmail.map((s) => ({ value: s, valid: false })),
    );

    fc.assert(
      fc.property(fieldArb, emailArb, fieldArb, (nameF, emailF, messageF) => {
        const data: ContactFormData = {
          name: nameF.value,
          email: emailF.value,
          message: messageF.value,
        };
        const errors = validateContactForm(data);

        // Each field has an error iff it was invalid
        expect(errors.name !== undefined).toBe(!nameF.valid);
        expect(errors.email !== undefined).toBe(!emailF.valid);
        expect(errors.message !== undefined).toBe(!messageF.valid);
      }),
      { numRuns: 200 },
    );
  });
});
