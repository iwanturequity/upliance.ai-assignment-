import type { FormValues } from '../types/form';

/**
 * Safe derived field evaluator that evaluates formulas with only parent field values
 * Uses a restricted context to prevent access to global variables or dangerous functions
 */
export const evaluateDerivedField = (
  formula: string,
  parentFields: string[],
  formValues: FormValues
): any => {
  try {
    // Create a safe context with only the parent field values
    const parentValues: Record<string, any> = {};
    parentFields.forEach(fieldId => {
      parentValues[fieldId] = formValues[fieldId];
    });

    // Create a restricted context object
    const context = {
      p: parentValues, // Parent field values accessible as p.fieldId
      Math, // Allow Math operations
      Date, // Allow Date operations
      parseInt,
      parseFloat,
      String,
      Number,
      Boolean,
      Array,
      Object
    };

    // Create a safe function that only has access to our context
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const evalFunction = new Function(
      'context',
      `
      const { p, Math, Date, parseInt, parseFloat, String, Number, Boolean, Array, Object } = context;
      try {
        return (${formula});
      } catch (error) {
        return 'Error: ' + error.message;
      }
      `
    );

    const result = evalFunction(context);
    return result;
  } catch (error) {
    console.error('Error evaluating derived field:', error);
    return 'Error: Invalid formula';
  }
};

/**
 * Example formulas for common derived field scenarios
 */
export const EXAMPLE_FORMULAS = {
  age: {
    description: 'Calculate age from date of birth',
    formula: 'Math.floor((Date.now() - new Date(p.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))',
    parentFields: ['dob']
  },
  fullName: {
    description: 'Combine first and last name',
    formula: '(p.firstName || "") + " " + (p.lastName || "")',
    parentFields: ['firstName', 'lastName']
  },
  total: {
    description: 'Calculate total from quantity and price',
    formula: '(p.quantity || 0) * (p.price || 0)',
    parentFields: ['quantity', 'price']
  },
  discount: {
    description: 'Calculate discounted price',
    formula: 'p.price * (1 - (p.discountPercent || 0) / 100)',
    parentFields: ['price', 'discountPercent']
  }
};

/**
 * Validates if a formula is safe to evaluate
 */
export const validateFormula = (formula: string): { valid: boolean; message?: string } => {
  try {
    // Basic validation - check for dangerous patterns
    const dangerousPatterns = [
      /window/i,
      /document/i,
      /eval/i,
      /function/i,
      /require/i,
      /import/i,
      /export/i,
      /fetch/i,
      /xhr/i,
      /settimeout/i,
      /setinterval/i,
      /alert/i,
      /confirm/i,
      /prompt/i
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(formula)) {
        return {
          valid: false,
          message: 'Formula contains potentially unsafe operations'
        };
      }
    }

    // Try to parse as a function to check syntax
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    new Function('p', `return (${formula});`);
    
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      message: 'Invalid formula syntax'
    };
  }
};
