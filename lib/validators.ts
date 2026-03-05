// lib/validators.ts
import { ContactFormData, ContactFormErrors } from './data';

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'El nombre es requerido';
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'El correo electrónico es requerido';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Formato de correo electrónico inválido (ejemplo: usuario@dominio.com)';
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'El mensaje es requerido';
  }

  return errors;
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}
