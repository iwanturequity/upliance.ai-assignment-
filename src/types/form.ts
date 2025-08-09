import type { Field } from './field';

export interface FormSchema {
  id: string;
  name: string;
  description?: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedForm {
  id: string;
  name: string;
  description?: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}

export interface FormValues {
  [fieldId: string]: any;
}

export interface FormErrors {
  [fieldId: string]: string;
}
