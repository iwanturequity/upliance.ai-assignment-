import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SavedForm } from '../types/form';
import { getSavedForms, saveForm, deleteForm, seedExampleForms } from '../utils/localStorage';

interface SavedFormsState {
  forms: SavedForm[];
  loading: boolean;
  error: string | null;
}

const initialState: SavedFormsState = {
  forms: [],
  loading: false,
  error: null,
};

export const savedFormsSlice = createSlice({
  name: 'savedForms',
  initialState,
  reducers: {
    // Load all saved forms from localStorage
    loadSavedForms: (state) => {
      state.loading = true;
      state.error = null;
      try {
        state.forms = getSavedForms();
        state.loading = false;
      } catch (error) {
        state.loading = false;
        state.error = 'Failed to load saved forms';
        console.error('Error loading saved forms:', error);
      }
    },

    // Save a form to localStorage and update state
    saveFormToStorage: (state, action: PayloadAction<SavedForm>) => {
      try {
        saveForm(action.payload);
        
        // Update state - either add new or update existing
        const existingIndex = state.forms.findIndex(f => f.id === action.payload.id);
        if (existingIndex >= 0) {
          state.forms[existingIndex] = action.payload;
        } else {
          state.forms.push(action.payload);
        }
        
        // Sort by updatedAt descending (most recent first)
        state.forms.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        
        state.error = null;
      } catch (error) {
        state.error = 'Failed to save form';
        console.error('Error saving form:', error);
      }
    },

    // Delete a form from localStorage and update state
    deleteFormFromStorage: (state, action: PayloadAction<string>) => {
      try {
        deleteForm(action.payload);
        state.forms = state.forms.filter(f => f.id !== action.payload);
        state.error = null;
      } catch (error) {
        state.error = 'Failed to delete form';
        console.error('Error deleting form:', error);
      }
    },

    // Seed example forms
    seedExampleFormsAction: (state) => {
      try {
        seedExampleForms();
        state.forms = getSavedForms();
        state.error = null;
      } catch (error) {
        state.error = 'Failed to seed example forms';
        console.error('Error seeding example forms:', error);
      }
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  loadSavedForms,
  saveFormToStorage,
  deleteFormFromStorage,
  seedExampleFormsAction,
  clearError,
  setLoading,
} = savedFormsSlice.actions;

export default savedFormsSlice.reducer;
