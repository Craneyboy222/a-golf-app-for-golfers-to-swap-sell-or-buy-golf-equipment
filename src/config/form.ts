/* Form configuration */

export const FORM_CONFIG = {
  validationRules: {
    username: {
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9_]+$/
    },
    password: {
      minLength: 8,
      requireNumbers: true,
      requireSpecialChars: true
    },
    email: {
      pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    }
  },
  errorMessages: {
    required: 'This field is required.',
    minLength: 'This field must be at least {minLength} characters.',
    maxLength: 'This field must be no more than {maxLength} characters.',
    pattern: 'This field does not match the required pattern.'
  }
};
