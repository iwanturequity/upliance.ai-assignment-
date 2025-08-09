import type { ValidationRule, FieldValidationResult } from '../types/field';

/**
 * Validates if a value is not empty
 */
export const validateRequired = (value: any): FieldValidationResult => {
  const isEmpty = value === null || value === undefined || value === '' || 
    (Array.isArray(value) && value.length === 0);
  
  return {
    valid: !isEmpty,
    message: isEmpty ? 'This field is required' : undefined
  };
};

/**
 * Validates minimum length for strings
 */
export const validateMinLength = (value: any, minLength: number): FieldValidationResult => {
  const stringValue = String(value || '');
  const isValid = stringValue.length >= minLength;
  
  return {
    valid: isValid,
    message: isValid ? undefined : `Minimum length is ${minLength} characters`
  };
};

/**
 * Validates maximum length for strings
 */
export const validateMaxLength = (value: any, maxLength: number): FieldValidationResult => {
  const stringValue = String(value || '');
  const isValid = stringValue.length <= maxLength;
  
  return {
    valid: isValid,
    message: isValid ? undefined : `Maximum length is ${maxLength} characters`
  };
};

/**
 * Validates email format
 */
export const validateEmail = (value: any): FieldValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const stringValue = String(value || '');
  const isValid = emailRegex.test(stringValue);
  
  return {
    valid: isValid,
    message: isValid ? undefined : 'Please enter a valid email address'
  };
};

/**
 * Validates password requirements (8+ characters, at least one number)
 */
export const validatePassword = (value: any): FieldValidationResult => {
  const stringValue = String(value || '');
  const hasMinLength = stringValue.length >= 8;
  const hasNumber = /\d/.test(stringValue);
  const isValid = hasMinLength && hasNumber;
  
  let message = undefined;
  if (!hasMinLength) {
    message = 'Password must be at least 8 characters long';
  } else if (!hasNumber) {
    message = 'Password must contain at least one number';
  }
  
  return {
    valid: isValid,
    message
  };
};

/**
 * Validates a field value against a single validation rule
 */
export const validateRule = (value: any, rule: ValidationRule): FieldValidationResult => {
  switch (rule.type) {
    case 'required':
      return validateRequired(value);
    case 'minLength':
      return validateMinLength(value, Number(rule.value) || 0);
    case 'maxLength':
      return validateMaxLength(value, Number(rule.value) || 0);
    case 'email':
      return validateEmail(value);
    case 'password':
      return validatePassword(value);
    default:
      return { valid: true };
  }
};

/**
 * Validates a field value against all its validation rules
 * Returns the first error message found, or null if all validations pass
 */
export const validateField = (value: any, rules: ValidationRule[]): string | null => {
  for (const rule of rules) {
    const result = validateRule(value, rule);
    if (!result.valid) {
      return result.message || 'Validation failed';
    }
  }
  return null;
};

/**
 * Validates all fields in a form
 */
export const validateForm = (values: Record<string, any>, fields: any[]): Record<string, string> => {
  const errors: Record<string, string> = {};
  
  fields.forEach(field => {
    if (!field.derivedConfig?.isDerived) { // Don't validate derived fields
      const error = validateField(values[field.id], field.validationRules);
      if (error) {
        errors[field.id] = error;
      }
    }
  });
  
  return errors;
};
