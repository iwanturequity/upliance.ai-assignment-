import React from 'react';
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  FormControlLabel,
  Checkbox,
  Select,
  MenuItem,
  InputLabel,
  FormHelperText,
  Box,
  Chip,
} from '@mui/material';
import { Functions } from '@mui/icons-material';
import type { Field } from '../../types/field';

interface FormFieldRendererProps {
  field: Field;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  disabled?: boolean;
}

const FormFieldRenderer: React.FC<FormFieldRendererProps> = ({
  field,
  value,
  error,
  onChange,
  disabled = false,
}) => {
  const { type, label, required, options, derivedConfig } = field;

  const commonProps = {
    error: !!error,
    helperText: error,
    disabled: disabled || derivedConfig?.isDerived,
    fullWidth: true,
  };

  const renderDerivedIndicator = () => {
    if (!derivedConfig?.isDerived) return null;
    
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Chip
          icon={<Functions />}
          label="Calculated Field"
          size="small"
          color="primary"
          variant="outlined"
        />
      </Box>
    );
  };

  switch (type) {
    case 'text':
      return (
        <Box>
          {renderDerivedIndicator()}
          <TextField
            label={label}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            {...commonProps}
          />
        </Box>
      );

    case 'number':
      return (
        <Box>
          {renderDerivedIndicator()}
          <TextField
            label={label}
            type="number"
            value={value || ''}
            onChange={(e) => onChange(e.target.value ? Number(e.target.value) : '')}
            required={required}
            {...commonProps}
          />
        </Box>
      );

    case 'textarea':
      return (
        <Box>
          {renderDerivedIndicator()}
          <TextField
            label={label}
            multiline
            rows={4}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            {...commonProps}
          />
        </Box>
      );

    case 'select':
      return (
        <FormControl {...commonProps}>
          {renderDerivedIndicator()}
          <InputLabel>{label}</InputLabel>
          <Select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            label={label}
            required={required}
          >
            {options?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          {error && <FormHelperText error>{error}</FormHelperText>}
        </FormControl>
      );

    case 'radio':
      return (
        <FormControl component="fieldset" error={!!error} disabled={disabled}>
          {renderDerivedIndicator()}
          <FormLabel component="legend" required={required}>
            {label}
          </FormLabel>
          <RadioGroup
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          >
            {options?.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={<Radio />}
                label={option.label}
              />
            ))}
          </RadioGroup>
          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
      );

    case 'checkbox':
      return (
        <FormControl error={!!error} disabled={disabled}>
          {renderDerivedIndicator()}
          <FormControlLabel
            control={
              <Checkbox
                checked={!!value}
                onChange={(e) => onChange(e.target.checked)}
              />
            }
            label={label}
          />
          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
      );

    case 'date':
      return (
        <Box>
          {renderDerivedIndicator()}
          <TextField
            label={label}
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            InputLabelProps={{
              shrink: true,
            }}
            {...commonProps}
          />
        </Box>
      );

    default:
      return (
        <Box>
          {renderDerivedIndicator()}
          <TextField
            label={label}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            {...commonProps}
          />
        </Box>
      );
  }
};

export default FormFieldRenderer;
