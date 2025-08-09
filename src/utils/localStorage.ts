import type { SavedForm, FormSchema } from '../types/form';

const STORAGE_KEY = 'formBuilder_savedForms';

/**
 * Retrieves all saved forms from localStorage
 */
export const getSavedForms = (): SavedForm[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const forms = JSON.parse(stored);
    return Array.isArray(forms) ? forms : [];
  } catch (error) {
    console.error('Error loading saved forms:', error);
    return [];
  }
};

/**
 * Saves a form schema to localStorage
 */
export const saveForm = (schema: FormSchema): void => {
  try {
    const savedForms = getSavedForms();
    const timestamp = new Date().toISOString();
    
    // Check if form already exists (update) or create new
    const existingIndex = savedForms.findIndex(form => form.id === schema.id);
    
    const savedForm: SavedForm = {
      ...schema,
      createdAt: existingIndex >= 0 ? savedForms[existingIndex].createdAt : timestamp,
      updatedAt: timestamp
    };
    
    if (existingIndex >= 0) {
      savedForms[existingIndex] = savedForm;
    } else {
      savedForms.push(savedForm);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedForms));
  } catch (error) {
    console.error('Error saving form:', error);
    throw new Error('Failed to save form to localStorage');
  }
};

/**
 * Deletes a form from localStorage
 */
export const deleteForm = (formId: string): void => {
  try {
    const savedForms = getSavedForms();
    const updatedForms = savedForms.filter(form => form.id !== formId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedForms));
  } catch (error) {
    console.error('Error deleting form:', error);
    throw new Error('Failed to delete form from localStorage');
  }
};

/**
 * Gets a specific form by ID
 */
export const getFormById = (formId: string): SavedForm | null => {
  const savedForms = getSavedForms();
  return savedForms.find(form => form.id === formId) || null;
};

/**
 * Clears all saved forms (useful for testing/reset)
 */
export const clearAllForms = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing forms:', error);
  }
};

/**
 * Seeds localStorage with example forms if none exist
 */
export const seedExampleForms = (): void => {
  const existingForms = getSavedForms();
  if (existingForms.length > 0) return; // Don't seed if forms already exist
  
  const exampleForm: FormSchema = {
    id: 'example-form-1',
    name: 'User Registration Form',
    description: 'Example form with derived field (age from DOB)',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    fields: [
      {
        id: 'firstName',
        type: 'text',
        label: 'First Name',
        required: true,
        order: 1,
        validationRules: [
          { type: 'required' },
          { type: 'minLength', value: 2 }
        ]
      },
      {
        id: 'lastName',
        type: 'text',
        label: 'Last Name',
        required: true,
        order: 2,
        validationRules: [
          { type: 'required' },
          { type: 'minLength', value: 2 }
        ]
      },
      {
        id: 'email',
        type: 'text',
        label: 'Email Address',
        required: true,
        order: 3,
        validationRules: [
          { type: 'required' },
          { type: 'email' }
        ]
      },
      {
        id: 'dob',
        type: 'date',
        label: 'Date of Birth',
        required: true,
        order: 4,
        validationRules: [
          { type: 'required' }
        ]
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (calculated)',
        required: false,
        order: 5,
        validationRules: [],
        derivedConfig: {
          isDerived: true,
          parentFields: ['dob'],
          formula: 'Math.floor((Date.now() - new Date(p.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))'
        }
      }
    ]
  };
  
  saveForm(exampleForm);
};
