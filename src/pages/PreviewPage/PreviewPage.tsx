import React from 'react';
import { Container, Typography, Box, Button, Alert } from '@mui/material';
import { ArrowBack, Build } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useFormState } from '../../hooks/useFormState';
import FormPreview from '../../components/FormPreview/FormPreview';
import type { FormValues } from '../../types/form';

const PreviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { schema } = useFormState();

  const handleBackToEditor = () => {
    navigate('/create');
  };

  const handleFormSubmit = (values: FormValues) => {
    // In a real app, this would submit to a backend
    console.log('Form submitted with values:', values);
    alert('Form submitted successfully! Check the console for form values.');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleBackToEditor}
          variant="outlined"
        >
          Back to Editor
        </Button>
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h4" gutterBottom>
            Form Preview
          </Typography>
          <Typography variant="body1" color="text.secondary">
            This is how your form will look to users
          </Typography>
        </Box>
      </Box>

      {/* No Form Alert */}
      {!schema && (
        <Alert 
          severity="info" 
          action={
            <Button 
              color="inherit" 
              size="small" 
              startIcon={<Build />}
              onClick={handleBackToEditor}
            >
              Create Form
            </Button>
          }
          sx={{ mb: 3 }}
        >
          No form to preview. Create a form first to see the preview.
        </Alert>
      )}

      {/* Form Preview */}
      <FormPreview 
        schema={schema} 
        showValidation={true}
        onSubmit={handleFormSubmit}
      />

      {/* Instructions */}
      {schema && schema.fields.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Alert severity="info">
            <Typography variant="body2">
              <strong>Preview Instructions:</strong><br />
              • Fill out the form to test validation rules<br />
              • Derived fields will automatically calculate based on parent field values<br />
              • Try submitting with invalid data to see validation messages<br />
              • This preview shows exactly how users will interact with your form
            </Typography>
          </Alert>
        </Box>
      )}
    </Container>
  );
};

export default PreviewPage;
