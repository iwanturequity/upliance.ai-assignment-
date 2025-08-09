import React from 'react';
import {
  Typography,
  IconButton,
  Chip,
  Box,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
  TextFields,
  Numbers,
  Notes,
  ArrowDropDown,
  RadioButtonChecked,
  CheckBox,
  DateRange,
  Functions,
} from '@mui/icons-material';
import type { Field } from '../../types/field';
import {
  FieldCardContainer,
  FieldInfoSection,
  FieldActionsSection,
  DerivedIndicator,
} from './FieldCard.styles';

interface FieldCardProps {
  field: Field;
  onEdit: (field: Field) => void;
  onDelete: (fieldId: string) => void;
  isDragging?: boolean;
}

const FieldCard: React.FC<FieldCardProps> = ({
  field,
  onEdit,
  onDelete,
  isDragging = false,
}) => {
  const getFieldIcon = (type: string) => {
    switch (type) {
      case 'text':
        return <TextFields />;
      case 'number':
        return <Numbers />;
      case 'textarea':
        return <Notes />;
      case 'select':
        return <ArrowDropDown />;
      case 'radio':
        return <RadioButtonChecked />;
      case 'checkbox':
        return <CheckBox />;
      case 'date':
        return <DateRange />;
      default:
        return <TextFields />;
    }
  };

  const getFieldTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      text: 'Text',
      number: 'Number',
      textarea: 'Textarea',
      select: 'Select',
      radio: 'Radio',
      checkbox: 'Checkbox',
      date: 'Date',
    };
    return typeMap[type] || type;
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(field);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete the field "${field.label}"?`)) {
      onDelete(field.id);
    }
  };

  return (
    <FieldCardContainer className={isDragging ? 'dragging' : ''}>
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 2, color: 'text.secondary' }}>
          <DragIcon />
        </Box>

        <FieldInfoSection>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {getFieldIcon(field.type)}
            <Box>
              <Typography variant="h6" component="div">
                {field.label}
                {field.required && (
                  <Typography component="span" color="error" sx={{ ml: 0.5 }}>
                    *
                  </Typography>
                )}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {getFieldTypeLabel(field.type)}
                {field.defaultValue && ` • Default: "${field.defaultValue}"`}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {field.derivedConfig?.isDerived && (
              <Tooltip title={`Formula: ${field.derivedConfig.formula}`}>
                <DerivedIndicator>
                  <Functions sx={{ fontSize: '1rem', mr: 0.5 }} />
                  Derived
                </DerivedIndicator>
              </Tooltip>
            )}
            
            {field.validationRules.length > 0 && !field.derivedConfig?.isDerived && (
              <Chip
                label={`${field.validationRules.length} rule${field.validationRules.length > 1 ? 's' : ''}`}
                size="small"
                variant="outlined"
                color="info"
              />
            )}
            
            {field.options && field.options.length > 0 && (
              <Chip
                label={`${field.options.length} option${field.options.length > 1 ? 's' : ''}`}
                size="small"
                variant="outlined"
                color="secondary"
              />
            )}
          </Box>
        </FieldInfoSection>

        <FieldActionsSection>
          <Tooltip title="Edit field">
            <IconButton onClick={handleEdit} size="small" color="primary">
              <EditIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Delete field">
            <IconButton onClick={handleDelete} size="small" color="error">
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </FieldActionsSection>
      </Box>
    </FieldCardContainer>
  );
};

export default FieldCard;
