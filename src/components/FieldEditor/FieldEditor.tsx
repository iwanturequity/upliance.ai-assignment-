import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Typography,
  Box,
  Chip,
  Autocomplete,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  ExpandMore as ExpandMoreIcon,
  Code as CodeIcon,
} from '@mui/icons-material';
import type { Field, ValidationRule, DerivedConfig } from '../../types/field';
import { FIELD_TYPES, VALIDATION_TYPES } from '../../utils/constants';
import { validateFormula, EXAMPLE_FORMULAS } from '../../utils/derivedEvaluator';
import {
  ValidationRuleBox,
  OptionsContainer,
  DerivedFieldContainer,
  FormulaExampleCard,
} from './FieldEditor.styles';

interface FieldEditorProps {
  open: boolean;
  field: Field | null;
  fields: Field[]; // All fields for derived field selection
  onSave: (field: Field) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

const FieldEditor: React.FC<FieldEditorProps> = ({
  open,
  field,
  fields,
  onSave,
  onCancel,
  isEdit = false,
}) => {
  const [formData, setFormData] = useState<Partial<Field>>({
    type: 'text',
    label: '',
    required: false,
    defaultValue: '',
    validationRules: [],
    options: [],
    derivedConfig: {
      isDerived: false,
      parentFields: [],
      formula: '',
    },
  });

  const [options, setOptions] = useState<Array<{ label: string; value: string }>>([]);
  const [newOption, setNewOption] = useState({ label: '', value: '' });
  const [formulaError, setFormulaError] = useState<string>('');

  useEffect(() => {
    if (field) {
      setFormData(field);
      setOptions(field.options || []);
    } else {
      // Reset for new field
      setFormData({
        type: 'text',
        label: '',
        required: false,
        defaultValue: '',
        validationRules: [],
        options: [],
        derivedConfig: {
          isDerived: false,
          parentFields: [],
          formula: '',
        },
      });
      setOptions([]);
    }
    setFormulaError('');
  }, [field, open]);

  const handleInputChange = (key: keyof Field, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleValidationRuleAdd = () => {
    const newRule: ValidationRule = {
      type: 'required',
      value: true,
    };
    setFormData(prev => ({
      ...prev,
      validationRules: [...(prev.validationRules || []), newRule],
    }));
  };

  const handleValidationRuleUpdate = (index: number, updates: Partial<ValidationRule>) => {
    setFormData(prev => ({
      ...prev,
      validationRules: prev.validationRules?.map((rule, i) =>
        i === index ? { ...rule, ...updates } : rule
      ) || [],
    }));
  };

  const handleValidationRuleRemove = (index: number) => {
    setFormData(prev => ({
      ...prev,
      validationRules: prev.validationRules?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleAddOption = () => {
    if (newOption.label && newOption.value) {
      const updatedOptions = [...options, newOption];
      setOptions(updatedOptions);
      setFormData(prev => ({ ...prev, options: updatedOptions }));
      setNewOption({ label: '', value: '' });
    }
  };

  const handleRemoveOption = (index: number) => {
    const updatedOptions = options.filter((_, i) => i !== index);
    setOptions(updatedOptions);
    setFormData(prev => ({ ...prev, options: updatedOptions }));
  };

  const handleDerivedConfigChange = (updates: Partial<DerivedConfig>) => {
    setFormData(prev => ({
      ...prev,
      derivedConfig: { ...prev.derivedConfig, ...updates } as DerivedConfig,
    }));

    // Validate formula if it's being updated
    if (updates.formula !== undefined) {
      const validation = validateFormula(updates.formula);
      setFormulaError(validation.valid ? '' : validation.message || 'Invalid formula');
    }
  };

  const handleSave = () => {
    if (!formData.label) {
      alert('Please enter a field label');
      return;
    }

    if (formData.derivedConfig?.isDerived && formulaError) {
      alert('Please fix the formula error before saving');
      return;
    }

    const fieldToSave: Field = {
      id: field?.id || `field_${Date.now()}`,
      type: formData.type || 'text',
      label: formData.label,
      required: formData.required || false,
      defaultValue: formData.defaultValue,
      validationRules: formData.validationRules || [],
      derivedConfig: formData.derivedConfig,
      options: ['select', 'radio'].includes(formData.type || '') ? options : undefined,
      order: field?.order || 0,
    };

    onSave(fieldToSave);
  };

  const insertExampleFormula = (example: typeof EXAMPLE_FORMULAS[keyof typeof EXAMPLE_FORMULAS]) => {
    handleDerivedConfigChange({ formula: example.formula });
  };

  const availableParentFields = fields.filter(f => 
    f.id !== field?.id && !f.derivedConfig?.isDerived
  );

  const needsOptions = ['select', 'radio'].includes(formData.type || '');

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="md" fullWidth>
      <DialogTitle>
        {isEdit ? 'Edit Field' : 'Add New Field'}
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {/* Basic Field Information */}
          <TextField
            label="Field Label"
            value={formData.label || ''}
            onChange={(e) => handleInputChange('label', e.target.value)}
            fullWidth
            required
          />

          <FormControl fullWidth>
            <InputLabel>Field Type</InputLabel>
            <Select
              value={formData.type || 'text'}
              onChange={(e) => handleInputChange('type', e.target.value)}
              disabled={formData.derivedConfig?.isDerived}
            >
              {FIELD_TYPES.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={formData.required || false}
                onChange={(e) => handleInputChange('required', e.target.checked)}
                disabled={formData.derivedConfig?.isDerived}
              />
            }
            label="Required Field"
          />

          {!formData.derivedConfig?.isDerived && (
            <TextField
              label="Default Value"
              value={formData.defaultValue || ''}
              onChange={(e) => handleInputChange('defaultValue', e.target.value)}
              fullWidth
            />
          )}

          {/* Options for Select/Radio fields */}
          {needsOptions && !formData.derivedConfig?.isDerived && (
            <OptionsContainer>
              <Typography variant="h6" gutterBottom>
                Options
              </Typography>
              
              {options.map((option, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
                  <TextField
                    size="small"
                    label="Label"
                    value={option.label}
                    onChange={(e) => {
                      const updated = [...options];
                      updated[index].label = e.target.value;
                      setOptions(updated);
                      setFormData(prev => ({ ...prev, options: updated }));
                    }}
                  />
                  <TextField
                    size="small"
                    label="Value"
                    value={option.value}
                    onChange={(e) => {
                      const updated = [...options];
                      updated[index].value = e.target.value;
                      setOptions(updated);
                      setFormData(prev => ({ ...prev, options: updated }));
                    }}
                  />
                  <IconButton onClick={() => handleRemoveOption(index)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))}
              
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <TextField
                  size="small"
                  label="New Option Label"
                  value={newOption.label}
                  onChange={(e) => setNewOption(prev => ({ ...prev, label: e.target.value }))}
                />
                <TextField
                  size="small"
                  label="New Option Value"
                  value={newOption.value}
                  onChange={(e) => setNewOption(prev => ({ ...prev, value: e.target.value }))}
                />
                <Button
                  variant="outlined"
                  onClick={handleAddOption}
                  startIcon={<AddIcon />}
                  disabled={!newOption.label || !newOption.value}
                >
                  Add
                </Button>
              </Box>
            </OptionsContainer>
          )}

          {/* Derived Field Configuration */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CodeIcon />
                <Typography>Derived Field Configuration</Typography>
                {formData.derivedConfig?.isDerived && (
                  <Chip label="Derived" color="primary" size="small" />
                )}
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <DerivedFieldContainer>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.derivedConfig?.isDerived || false}
                      onChange={(e) => handleDerivedConfigChange({ isDerived: e.target.checked })}
                    />
                  }
                  label="This is a derived field (calculated from other fields)"
                />

                {formData.derivedConfig?.isDerived && (
                  <Box sx={{ mt: 2 }}>
                    <Autocomplete
                      multiple
                      options={availableParentFields}
                      getOptionLabel={(option) => option.label}
                      value={availableParentFields.filter(f => 
                        formData.derivedConfig?.parentFields.includes(f.id)
                      )}
                      onChange={(_, selectedFields) => {
                        handleDerivedConfigChange({
                          parentFields: selectedFields.map(f => f.id),
                        });
                      }}
                      renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                          <Chip
                            variant="outlined"
                            label={option.label}
                            {...getTagProps({ index })}
                            key={option.id}
                          />
                        ))
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Parent Fields"
                          placeholder="Select fields that this field depends on"
                        />
                      )}
                      sx={{ mb: 2 }}
                    />

                    <TextField
                      label="Formula"
                      multiline
                      rows={3}
                      value={formData.derivedConfig?.formula || ''}
                      onChange={(e) => handleDerivedConfigChange({ formula: e.target.value })}
                      placeholder="Enter JavaScript expression using p.fieldId syntax"
                      fullWidth
                      error={!!formulaError}
                      helperText={formulaError || 'Use p.fieldId to reference parent field values'}
                      sx={{ mb: 2 }}
                    />

                    <Typography variant="subtitle2" gutterBottom>
                      Formula Examples:
                    </Typography>
                    {Object.entries(EXAMPLE_FORMULAS).map(([key, example]) => (
                      <FormulaExampleCard
                        key={key}
                        elevation={0}
                        onClick={() => insertExampleFormula(example)}
                      >
                        <Typography variant="body2" fontWeight="medium">
                          {example.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                          {example.formula}
                        </Typography>
                      </FormulaExampleCard>
                    ))}
                  </Box>
                )}
              </DerivedFieldContainer>
            </AccordionDetails>
          </Accordion>

          {/* Validation Rules */}
          {!formData.derivedConfig?.isDerived && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Validation Rules ({formData.validationRules?.length || 0})</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box>
                  {formData.validationRules?.map((rule, index) => (
                    <ValidationRuleBox key={index}>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1 }}>
                        <FormControl sx={{ minWidth: 200 }}>
                          <InputLabel>Validation Type</InputLabel>
                          <Select
                            value={rule.type}
                            onChange={(e) => handleValidationRuleUpdate(index, { 
                              type: e.target.value as ValidationRule['type'] 
                            })}
                          >
                            {VALIDATION_TYPES.map((type) => (
                              <MenuItem key={type.value} value={type.value}>
                                {type.label}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        {['minLength', 'maxLength'].includes(rule.type) && (
                          <TextField
                            type="number"
                            label="Value"
                            value={rule.value || ''}
                            onChange={(e) => handleValidationRuleUpdate(index, { 
                              value: parseInt(e.target.value) || 0 
                            })}
                            sx={{ width: 120 }}
                          />
                        )}

                        <IconButton
                          onClick={() => handleValidationRuleRemove(index)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </ValidationRuleBox>
                  ))}

                  <Button
                    variant="outlined"
                    onClick={handleValidationRuleAdd}
                    startIcon={<AddIcon />}
                    sx={{ mt: 1 }}
                  >
                    Add Validation Rule
                  </Button>
                </Box>
              </AccordionDetails>
            </Accordion>
          )}

          {formData.derivedConfig?.isDerived && (
            <Alert severity="info">
              Derived fields are automatically calculated and cannot have validation rules or be required.
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button 
          onClick={handleSave} 
          variant="contained"
          disabled={!formData.label || (formData.derivedConfig?.isDerived && !!formulaError)}
        >
          {isEdit ? 'Update' : 'Add'} Field
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FieldEditor;
