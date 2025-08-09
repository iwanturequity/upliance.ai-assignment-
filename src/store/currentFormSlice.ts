import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FormSchema } from '../types/form';
import type { Field } from '../types/field';

interface CurrentFormState {
  schema: FormSchema | null;
  isModified: boolean;
  activeFieldId: string | null;
}

const initialState: CurrentFormState = {
  schema: null,
  isModified: false,
  activeFieldId: null,
};

const generateFieldId = (): string => {
  return `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const generateFormId = (): string => {
  return `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const currentFormSlice = createSlice({
  name: 'currentForm',
  initialState,
  reducers: {
    // Initialize a new form
    createNewForm: (state, action: PayloadAction<{ name: string; description?: string }>) => {
      const { name, description } = action.payload;
      const timestamp = new Date().toISOString();
      
      state.schema = {
        id: generateFormId(),
        name,
        description,
        fields: [],
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      state.isModified = false;
      state.activeFieldId = null;
    },

    // Load an existing form for editing
    loadForm: (state, action: PayloadAction<FormSchema>) => {
      state.schema = { ...action.payload };
      state.isModified = false;
      state.activeFieldId = null;
    },

    // Update form metadata
    updateFormMetadata: (state, action: PayloadAction<{ name?: string; description?: string }>) => {
      if (state.schema) {
        if (action.payload.name !== undefined) {
          state.schema.name = action.payload.name;
        }
        if (action.payload.description !== undefined) {
          state.schema.description = action.payload.description;
        }
        state.schema.updatedAt = new Date().toISOString();
        state.isModified = true;
      }
    },

    // Add a new field
    addField: (state, action: PayloadAction<Omit<Field, 'id' | 'order'>>) => {
      if (state.schema) {
        const newField: Field = {
          ...action.payload,
          id: generateFieldId(),
          order: state.schema.fields.length + 1,
        };
        state.schema.fields.push(newField);
        state.schema.updatedAt = new Date().toISOString();
        state.isModified = true;
        state.activeFieldId = newField.id;
      }
    },

    // Update an existing field
    updateField: (state, action: PayloadAction<{ fieldId: string; updates: Partial<Field> }>) => {
      if (state.schema) {
        const fieldIndex = state.schema.fields.findIndex(f => f.id === action.payload.fieldId);
        if (fieldIndex >= 0) {
          state.schema.fields[fieldIndex] = {
            ...state.schema.fields[fieldIndex],
            ...action.payload.updates,
          };
          state.schema.updatedAt = new Date().toISOString();
          state.isModified = true;
        }
      }
    },

    // Remove a field
    removeField: (state, action: PayloadAction<string>) => {
      if (state.schema) {
        state.schema.fields = state.schema.fields.filter(f => f.id !== action.payload);
        // Reorder remaining fields
        state.schema.fields.forEach((field, index) => {
          field.order = index + 1;
        });
        state.schema.updatedAt = new Date().toISOString();
        state.isModified = true;
        if (state.activeFieldId === action.payload) {
          state.activeFieldId = null;
        }
      }
    },

    // Reorder fields
    reorderFields: (state, action: PayloadAction<{ fromIndex: number; toIndex: number }>) => {
      if (state.schema) {
        const { fromIndex, toIndex } = action.payload;
        const fields = [...state.schema.fields];
        const [movedField] = fields.splice(fromIndex, 1);
        fields.splice(toIndex, 0, movedField);
        
        // Update order property
        fields.forEach((field, index) => {
          field.order = index + 1;
        });
        
        state.schema.fields = fields;
        state.schema.updatedAt = new Date().toISOString();
        state.isModified = true;
      }
    },

    // Set active field for editing
    setActiveField: (state, action: PayloadAction<string | null>) => {
      state.activeFieldId = action.payload;
    },

    // Mark form as saved (reset modified flag)
    markAsSaved: (state) => {
      state.isModified = false;
    },

    // Clear current form
    clearForm: (state) => {
      state.schema = null;
      state.isModified = false;
      state.activeFieldId = null;
    },
  },
});

export const {
  createNewForm,
  loadForm,
  updateFormMetadata,
  addField,
  updateField,
  removeField,
  reorderFields,
  setActiveField,
  markAsSaved,
  clearForm,
} = currentFormSlice.actions;

export default currentFormSlice.reducer;
