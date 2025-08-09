import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { InboxOutlined } from '@mui/icons-material';
import type { Field } from '../../types/field';
import FieldCard from '../FieldCard/FieldCard';

interface FieldListProps {
  fields: Field[];
  onEditField: (field: Field) => void;
  onDeleteField: (fieldId: string) => void;
  onReorderFields?: (fromIndex: number, toIndex: number) => void;
}

const FieldList: React.FC<FieldListProps> = ({
  fields,
  onEditField,
  onDeleteField,
}) => {
  if (fields.length === 0) {
    return (
      <Paper
        elevation={1}
        sx={{
          p: 4,
          textAlign: 'center',
          backgroundColor: 'grey.50',
          border: '2px dashed',
          borderColor: 'grey.300',
        }}
      >
        <InboxOutlined sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No fields added yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click "Add Field" to start building your form
        </Typography>
      </Paper>
    );
  }

  // Sort fields by order
  const sortedFields = [...fields].sort((a, b) => a.order - b.order);

  return (
    <Box>
      {sortedFields.map((field) => (
        <FieldCard
          key={field.id}
          field={field}
          onEdit={onEditField}
          onDelete={onDeleteField}
        />
      ))}
    </Box>
  );
};

export default FieldList;
