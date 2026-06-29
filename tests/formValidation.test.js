const {
  validateName,
  validateEmail,
  validateMessage,
  validateContactForm
} = require('../src/formValidation');

describe('validateName', () => {
  test('returns valid for a proper name', () => {
    expect(validateName('Javier')).toEqual({ valid: true, error: null });
  });

  test('returns valid for a name with spaces', () => {
    expect(validateName('Javier Molina')).toEqual({ valid: true, error: null });
  });

  test('returns valid for exactly 2 characters', () => {
    expect(validateName('Jo')).toEqual({ valid: true, error: null });
  });

  test('returns error for empty string', () => {
    const result = validateName('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre es obligatorio.');
  });

  test('returns error for whitespace-only string', () => {
    const result = validateName('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre es obligatorio.');
  });

  test('returns error for single character', () => {
    const result = validateName('A');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre debe tener al menos 2 caracteres.');
  });

  test('returns error for null', () => {
    const result = validateName(null);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre es obligatorio.');
  });

  test('returns error for undefined', () => {
    const result = validateName(undefined);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre es obligatorio.');
  });

  test('returns error for number', () => {
    const result = validateName(123);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El nombre es obligatorio.');
  });

  test('trims leading/trailing whitespace before validation', () => {
    expect(validateName('  Ana  ')).toEqual({ valid: true, error: null });
  });
});

describe('validateEmail', () => {
  test('returns valid for a proper email', () => {
    expect(validateEmail('test@example.com')).toEqual({ valid: true, error: null });
  });

  test('returns valid for email with subdomain', () => {
    expect(validateEmail('user@mail.example.com')).toEqual({ valid: true, error: null });
  });

  test('returns valid for email with dots in local part', () => {
    expect(validateEmail('first.last@example.com')).toEqual({ valid: true, error: null });
  });

  test('returns error for empty string', () => {
    const result = validateEmail('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El correo electrónico es obligatorio.');
  });

  test('returns error for whitespace-only string', () => {
    const result = validateEmail('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El correo electrónico es obligatorio.');
  });

  test('returns error for missing @', () => {
    const result = validateEmail('testexample.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El formato del correo electrónico no es válido.');
  });

  test('returns error for missing domain', () => {
    const result = validateEmail('test@');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El formato del correo electrónico no es válido.');
  });

  test('returns error for missing local part', () => {
    const result = validateEmail('@example.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El formato del correo electrónico no es válido.');
  });

  test('returns error for missing TLD', () => {
    const result = validateEmail('test@example');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El formato del correo electrónico no es válido.');
  });

  test('returns error for spaces in email', () => {
    const result = validateEmail('test @example.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El formato del correo electrónico no es válido.');
  });

  test('returns error for null', () => {
    const result = validateEmail(null);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El correo electrónico es obligatorio.');
  });

  test('returns error for undefined', () => {
    const result = validateEmail(undefined);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El correo electrónico es obligatorio.');
  });

  test('returns error for number', () => {
    const result = validateEmail(42);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El correo electrónico es obligatorio.');
  });
});

describe('validateMessage', () => {
  test('returns valid for a message with 10+ characters', () => {
    expect(validateMessage('Quiero información sobre sus servicios')).toEqual({
      valid: true,
      error: null
    });
  });

  test('returns valid for exactly 10 characters', () => {
    expect(validateMessage('0123456789')).toEqual({ valid: true, error: null });
  });

  test('returns error for empty string', () => {
    const result = validateMessage('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje es obligatorio.');
  });

  test('returns error for whitespace-only string', () => {
    const result = validateMessage('     ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje es obligatorio.');
  });

  test('returns error for message shorter than 10 characters', () => {
    const result = validateMessage('Hola');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje debe tener al menos 10 caracteres.');
  });

  test('returns error for 9-character message', () => {
    const result = validateMessage('123456789');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje debe tener al menos 10 caracteres.');
  });

  test('returns error for null', () => {
    const result = validateMessage(null);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje es obligatorio.');
  });

  test('returns error for undefined', () => {
    const result = validateMessage(undefined);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje es obligatorio.');
  });

  test('trims whitespace before length check', () => {
    const result = validateMessage('  short   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('El mensaje debe tener al menos 10 caracteres.');
  });
});

describe('validateContactForm', () => {
  test('returns valid when all fields are correct', () => {
    const result = validateContactForm({
      name: 'Javier Molina',
      email: 'javier@example.com',
      message: 'Me gustaría saber más sobre sus servicios de consultoría.'
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  test('returns all errors when all fields are empty', () => {
    const result = validateContactForm({ name: '', email: '', message: '' });
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveProperty('name');
    expect(result.errors).toHaveProperty('email');
    expect(result.errors).toHaveProperty('message');
  });

  test('returns only name error when name is invalid', () => {
    const result = validateContactForm({
      name: '',
      email: 'valid@example.com',
      message: 'Un mensaje válido con más de diez caracteres'
    });
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors)).toEqual(['name']);
  });

  test('returns only email error when email is invalid', () => {
    const result = validateContactForm({
      name: 'Javier',
      email: 'invalid',
      message: 'Un mensaje válido con más de diez caracteres'
    });
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors)).toEqual(['email']);
  });

  test('returns only message error when message is too short', () => {
    const result = validateContactForm({
      name: 'Javier',
      email: 'javier@example.com',
      message: 'corto'
    });
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors)).toEqual(['message']);
  });

  test('returns multiple errors for multiple invalid fields', () => {
    const result = validateContactForm({
      name: '',
      email: 'bad',
      message: 'ok long enough message here'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveProperty('name');
    expect(result.errors).toHaveProperty('email');
    expect(result.errors).not.toHaveProperty('message');
  });
});
