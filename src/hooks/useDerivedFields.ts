import { useMemo } from 'react';
import { evaluateDerivedField } from '../utils/derivedEvaluator';
import type { Field } from '../types/field';
import type { FormValues } from '../types/form';

export const useDerivedFields = (fields: Field[], formValues: FormValues) => {
  const derivedValues = useMemo(() => {
    const derived: FormValues = {};
    
    // Get all derived fields
    const derivedFields = fields.filter(field => field.derivedConfig?.isDerived);
    
    // Calculate derived values
    derivedFields.forEach(field => {
      if (field.derivedConfig) {
        const { parentFields, formula } = field.derivedConfig;
        
        // Check if all parent fields have values
        const hasAllParentValues = parentFields.every(parentId => 
          formValues[parentId] !== undefined && formValues[parentId] !== null && formValues[parentId] !== ''
        );
        
        if (hasAllParentValues) {
          try {
            const value = evaluateDerivedField(formula, parentFields, formValues);
            derived[field.id] = value;
          } catch (error) {
            console.error(`Error calculating derived field ${field.id}:`, error);
            derived[field.id] = 'Error';
          }
        } else {
          derived[field.id] = '';
        }
      }
    });
    
    return derived;
  }, [fields, formValues]);
  
  // Combine regular form values with derived values
  const combinedValues = useMemo(() => ({
    ...formValues,
    ...derivedValues,
  }), [formValues, derivedValues]);
  
  return {
    derivedValues,
    combinedValues,
  };
};
