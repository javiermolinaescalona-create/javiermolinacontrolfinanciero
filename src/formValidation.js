/**
 * Form validation module for the contact form.
 * Validates name, email, and message fields.
 */

/**
 * Validates that a name is non-empty and at least 2 characters.
 * @param {string} name
 * @returns {{ valid: boolean, error: string | null }}
 */
function validateName(name) {
  if (typeof name !== 'string') {
    return { valid: false, error: 'El nombre es obligatorio.' };
  }
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'El nombre es obligatorio.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'El nombre debe tener al menos 2 caracteres.' };
  }
  return { valid: true, error: null };
}

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {{ valid: boolean, error: string | null }}
 */
function validateEmail(email) {
  if (typeof email !== 'string') {
    return { valid: false, error: 'El correo electrónico es obligatorio.' };
  }
  const trimmed = email.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'El correo electrónico es obligatorio.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'El formato del correo electrónico no es válido.' };
  }
  return { valid: true, error: null };
}

/**
 * Validates that a message is non-empty and at least 10 characters.
 * @param {string} message
 * @returns {{ valid: boolean, error: string | null }}
 */
function validateMessage(message) {
  if (typeof message !== 'string') {
    return { valid: false, error: 'El mensaje es obligatorio.' };
  }
  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'El mensaje es obligatorio.' };
  }
  if (trimmed.length < 10) {
    return { valid: false, error: 'El mensaje debe tener al menos 10 caracteres.' };
  }
  return { valid: true, error: null };
}

/**
 * Validates all contact form fields.
 * @param {{ name: string, email: string, message: string }} formData
 * @returns {{ valid: boolean, errors: Object.<string, string> }}
 */
function validateContactForm(formData) {
  const errors = {};

  const nameResult = validateName(formData.name);
  if (!nameResult.valid) {
    errors.name = nameResult.error;
  }

  const emailResult = validateEmail(formData.email);
  if (!emailResult.valid) {
    errors.email = emailResult.error;
  }

  const messageResult = validateMessage(formData.message);
  if (!messageResult.valid) {
    errors.message = messageResult.error;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

module.exports = {
  validateName,
  validateEmail,
  validateMessage,
  validateContactForm
};
