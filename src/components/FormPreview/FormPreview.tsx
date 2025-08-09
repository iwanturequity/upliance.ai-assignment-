import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  Divider,
} from '@mui/material';
import { Preview as PreviewIcon, CheckCircle } from '@mui/icons-material';
import type { FormSchema, FormValues, FormErrors } from '../../types/form';
import { validateForm } from '../../utils/validators';
import { useDerivedFields } from '../../hooks/useDerivedFields';
import FormFieldRenderer from './FormFieldRenderer';

interface FormPreviewProps {
  schema: FormSchema | null;
  showValidation?: boolean;
  onSubmit?: (values: FormValues) => void;
}

const FormPreview: React.FC<FormPreviewProps> = ({
  schema,
  showValidation = true,
  onSubmit,
}) => {
  const [formValues, setFormValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Use derived fields hook to calculate derived values
  const { combinedValues } = useDerivedFields(schema?.fields || [], formValues);

  useEffect(() => {
    if (schema) {
      // Initialize form values with default values
      const initialValues: FormValues = {};
      schema.fields.forEach(field => {
        if (!field.derivedConfig?.isDerived && field.defaultValue !== undefined) {
          initialValues[field.id] = field.defaultValue;
        }
      });
      setFormValues(initialValues);
      setErrors({});
      setSubmitted(false);
    }
  }, [schema]);

  useEffect(() => {
    // Real-time validation if form has been submitted
    if (submitted && showValidation && schema) {
      const validationErrors = validateForm(combinedValues, schema.fields);
      setErrors(validationErrors);
    }
  }, [combinedValues, submitted, showValidation, schema]);

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormValues(prev => ({
      ...prev,
      [fieldId]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[fieldId]) {
      setErrors(prev => ({
        ...prev,
        [fieldId]: '',
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!schema) return;

    // Validate form
    const validationErrors = validateForm(combinedValues, schema.fields);
    setErrors(validationErrors);

    // If no errors, call onSubmit
    if (Object.keys(validationErrors).length === 0) {
      onSubmit?.(combinedValues);
    }
  };

  if (!schema) {
    return (
      <Paper elevation={1} sx={{ p: 4, textAlign: 'center' }}>
        <PreviewIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No form to preview
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create a form or load a saved form to see the preview
        </Typography>
      </Paper>
    );
  }

  // Sort fields by order for display
  const sortedFields = [...schema.fields].sort((a, b) => a.order - b.order);
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Paper elevation={2} sx={{ p: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {schema.name}
        </Typography>
        {schema.description && (
          <Typography variant="body1" color="text.secondary" paragraph>
            {schema.description}
          </Typography>
        )}
        <Divider />
      </Box>

      {submitted && hasErrors && showValidation && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Please fix the following errors before submitting:
          <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
            {Object.entries(errors).map(([fieldId, error]) => {
              const field = schema.fields.find(f => f.id === fieldId);
              return (
                <li key={fieldId}>
                  <strong>{field?.label}:</strong> {error}
                </li>
              );
            })}
          </ul>
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
          {sortedFields.map((field) => (
            <Box key={field.id}>
              <FormFieldRenderer
                field={field}
                value={combinedValues[field.id]}
                error={showValidation ? errors[field.id] : undefined}
                onChange={(value) => handleFieldChange(field.id, value)}
              />
            </Box>
          ))}
        </Box>

        {onSubmit && (
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<CheckCircle />}
              sx={{ minWidth: 200 }}
            >
              Submit Form
            </Button>
          </Box>
        )}
      </form>

      {submitted && !hasErrors && onSubmit && (
        <Alert severity="success" sx={{ mt: 3 }}>
          Form submitted successfully! All validation checks passed.
        </Alert>
      )}
    </Paper>
  );
};

export default FormPreview;
