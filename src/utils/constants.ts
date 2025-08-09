export const FIELD_TYPES = [
  { value: 'text', label: 'Text Input' },
  { value: 'number', label: 'Number Input' },
  { value: 'textarea', label: 'Text Area' },
  { value: 'select', label: 'Select Dropdown' },
  { value: 'radio', label: 'Radio Button' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Date Picker' },
] as const;

export const VALIDATION_TYPES = [
  { value: 'required', label: 'Required' },
  { value: 'minLength', label: 'Minimum Length' },
  { value: 'maxLength', label: 'Maximum Length' },
  { value: 'email', label: 'Email Format' },
  { value: 'password', label: 'Password (8+ chars, 1+ number)' },
] as const;

export const DERIVED_FIELD_EXAMPLES = [
  {
    label: 'Age from Date of Birth',
    formula: 'Math.floor((Date.now() - new Date(p.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))',
    description: 'Calculates age in years from a date of birth field named "dob"'
  },
  {
    label: 'Full Name',
    formula: '(p.firstName || "") + " " + (p.lastName || "")',
    description: 'Combines first and last name fields'
  },
  {
    label: 'Total Price',
    formula: '(p.quantity || 0) * (p.unitPrice || 0)',
    description: 'Multiplies quantity by unit price'
  }
] as const;
