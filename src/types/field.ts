export type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'email' | 'password';
  value?: string | number | boolean;
  message?: string;
}

export interface DerivedConfig {
  isDerived: boolean;
  parentFields: string[]; // Field IDs that this derived field depends on
  formula: string; // JavaScript expression to evaluate
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  validationRules: ValidationRule[];
  derivedConfig?: DerivedConfig;
  // For select/radio options
  options?: Array<{ label: string; value: string }>;
  // For organizing fields
  order: number;
}

export interface FieldValidationResult {
  valid: boolean;
  message?: string;
}
