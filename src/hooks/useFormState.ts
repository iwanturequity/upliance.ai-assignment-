import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import {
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
} from '../store/currentFormSlice';

export const useFormState = () => {
  const dispatch = useDispatch();
  const currentForm = useSelector((state: RootState) => state.currentForm);

  return {
    // State
    schema: currentForm.schema,
    isModified: currentForm.isModified,
    activeFieldId: currentForm.activeFieldId,
    
    // Actions
    createNewForm: (payload: { name: string; description?: string }) => 
      dispatch(createNewForm(payload)),
    
    loadForm: (schema: any) => dispatch(loadForm(schema)),
    
    updateFormMetadata: (updates: { name?: string; description?: string }) =>
      dispatch(updateFormMetadata(updates)),
    
    addField: (field: any) => dispatch(addField(field)),
    
    updateField: (fieldId: string, updates: any) =>
      dispatch(updateField({ fieldId, updates })),
    
    removeField: (fieldId: string) => dispatch(removeField(fieldId)),
    
    reorderFields: (fromIndex: number, toIndex: number) =>
      dispatch(reorderFields({ fromIndex, toIndex })),
    
    setActiveField: (fieldId: string | null) => dispatch(setActiveField(fieldId)),
    
    markAsSaved: () => dispatch(markAsSaved()),
    
    clearForm: () => dispatch(clearForm()),
  };
};
