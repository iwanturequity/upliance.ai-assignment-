import { styled } from '@mui/material/styles';
import { Card, Box } from '@mui/material';

export const FieldCardContainer = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  cursor: 'grab',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-2px)',
  },
  '&.dragging': {
    opacity: 0.8,
    transform: 'rotate(5deg)',
    cursor: 'grabbing',
  },
}));

export const FieldInfoSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  flexGrow: 1,
}));

export const FieldActionsSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

export const DerivedIndicator = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.5, 1),
  backgroundColor: theme.palette.primary.light + '20',
  border: `1px solid ${theme.palette.primary.light}`,
  borderRadius: theme.spacing(1),
  fontSize: '0.75rem',
  fontWeight: 'bold',
  color: theme.palette.primary.dark,
}));
