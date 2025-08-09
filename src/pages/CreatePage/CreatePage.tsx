import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Save as SaveIcon,
  Preview as PreviewIcon,
} from '@mui/icons-material';
import { useFormState } from '../../hooks/useFormState';
import { saveFormToStorage } from '../../store/savedFormsSlice';
import type { Field } from '../../types/field';
import FieldEditor from '../../components/FieldEditor/FieldEditor';
import FieldList from '../../components/FieldList/FieldList';
import ConfirmDialog from '../../components/Shared/ConfirmDialog';

const CreatePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    schema,
    isModified,
    addField,
    updateField,
    removeField,
    createNewForm,
    updateFormMetadata,
    markAsSaved,
  } = useFormState();

  const [fieldEditorOpen, setFieldEditorOpen] = useState(false);
  const [editingField, setEditingField] = useState<Field | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleNewForm = () => {
    if (isModified) {
      setConfirmDialogOpen(true);
    } else {
      createNewFormInternal();
    }
  };

  const createNewFormInternal = () => {
    createNewForm({
      name: 'Untitled Form',
      description: '',
    });
    setConfirmDialogOpen(false);
  };

  const handleAddField = () => {
    setEditingField(null);
    setFieldEditorOpen(true);
  };

  const handleEditField = (field: Field) => {
    setEditingField(field);
    setFieldEditorOpen(true);
  };

  const handleDeleteField = (fieldId: string) => {
    removeField(fieldId);
  };

  const handleFieldSave = (field: Field) => {
    if (editingField) {
      updateField(field.id, field);
    } else {
      addField(field);
    }
    setFieldEditorOpen(false);
    setEditingField(null);
  };

  const handleFieldCancel = () => {
    setFieldEditorOpen(false);
    setEditingField(null);
  };

  const handleSave = () => {
    if (!schema) {
      showSnackbar('No form to save');
      return;
    }

    if (schema.name === 'Untitled Form') {
      setFormName(schema.name);
      setFormDescription(schema.description || '');
      setSaveDialogOpen(true);
    } else {
      saveFormInternal(schema.name, schema.description);
    }
  };

  const saveFormInternal = (name: string, description?: string) => {
    if (!schema) return;

    if (!name.trim()) {
      showSnackbar('Please enter a form name');
      return;
    }

    try {
      // Update form metadata
      updateFormMetadata({ name: name.trim(), description: description?.trim() });
      
      // Save to localStorage
      const updatedSchema = {
        ...schema,
        name: name.trim(),
        description: description?.trim(),
        updatedAt: new Date().toISOString(),
      };
      
      dispatch(saveFormToStorage(updatedSchema));
      markAsSaved();
      setSaveDialogOpen(false);
      showSnackbar('Form saved successfully!');
    } catch (error) {
      console.error('Error saving form:', error);
      showSnackbar('Failed to save form');
    }
  };

  const handleSaveDialogConfirm = () => {
    saveFormInternal(formName, formDescription);
  };

  const handlePreview = () => {
    navigate('/preview');
  };

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const hasFields = schema?.fields.length || 0 > 0;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Form Builder
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create and customize your forms with various field types and validation rules
        </Typography>
      </Box>

      {/* Toolbar */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleNewForm}
        >
          New Form
        </Button>
        
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={handleAddField}
          disabled={!schema}
        >
          Add Field
        </Button>

        <Box sx={{ flexGrow: 1 }} />

        <Button
          variant="outlined"
          startIcon={<PreviewIcon />}
          onClick={handlePreview}
          disabled={!schema || !hasFields}
        >
          Preview
        </Button>

        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          disabled={!schema || !hasFields}
          color={isModified ? 'warning' : 'primary'}
        >
          {isModified ? 'Save Changes' : 'Save Form'}
        </Button>
      </Box>

      {/* Form Metadata */}
      {schema && (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Form Information
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              label="Form Name"
              value={schema.name}
              onChange={(e) => updateFormMetadata({ name: e.target.value })}
              sx={{ minWidth: 300 }}
            />
            <TextField
              label="Description (optional)"
              value={schema.description || ''}
              onChange={(e) => updateFormMetadata({ description: e.target.value })}
              sx={{ minWidth: 400 }}
              multiline
              rows={2}
            />
          </Box>
        </Paper>
      )}

      {/* Fields List */}
      <Paper elevation={2} sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">
            Form Fields ({schema?.fields.length || 0})
          </Typography>
          
          {schema && hasFields && (
            <Typography variant="body2" color="text.secondary">
              Drag to reorder • Click to edit
            </Typography>
          )}
        </Box>

        {schema ? (
          <FieldList
            fields={schema.fields}
            onEditField={handleEditField}
            onDeleteField={handleDeleteField}
          />
        ) : (
          <Alert severity="info">
            Click "New Form" to start creating a form
          </Alert>
        )}
      </Paper>

      {/* Field Editor Dialog */}
      <FieldEditor
        open={fieldEditorOpen}
        field={editingField}
        fields={schema?.fields || []}
        onSave={handleFieldSave}
        onCancel={handleFieldCancel}
        isEdit={!!editingField}
      />

      {/* Save Dialog */}
      <Dialog open={saveDialogOpen} onClose={() => setSaveDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Save Form</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Form Name"
            fullWidth
            variant="outlined"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Description (optional)"
            fullWidth
            variant="outlined"
            multiline
            rows={3}
            value={formDescription}
            onChange={(e) => setFormDescription(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSaveDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveDialogConfirm} variant="contained" disabled={!formName.trim()}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirm Dialog for New Form */}
      <ConfirmDialog
        open={confirmDialogOpen}
        title="Create New Form"
        message="You have unsaved changes. Creating a new form will discard these changes. Continue?"
        onConfirm={createNewFormInternal}
        onCancel={() => setConfirmDialogOpen(false)}
        confirmText="Create New"
        severity="warning"
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </Container>
  );
};

export default CreatePage;
