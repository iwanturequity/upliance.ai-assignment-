import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Alert,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Fab,
} from '@mui/material';
import {
  Add as AddIcon,
  Preview as PreviewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  CalendarToday,
  Description,
  Functions,
} from '@mui/icons-material';
import type { RootState } from '../../store';
import { loadSavedForms, deleteFormFromStorage, seedExampleFormsAction } from '../../store/savedFormsSlice';
import { loadForm, clearForm } from '../../store/currentFormSlice';
import type { SavedForm } from '../../types/form';
import ConfirmDialog from '../../components/Shared/ConfirmDialog';

const MyFormsPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { forms, loading, error } = useSelector((state: RootState) => state.savedForms);
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedFormId, setSelectedFormId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [formToDelete, setFormToDelete] = useState<SavedForm | null>(null);

  useEffect(() => {
    dispatch(loadSavedForms());
  }, [dispatch]);

  const handleCreateNew = () => {
    dispatch(clearForm());
    navigate('/create');
  };

  const handlePreviewForm = (form: SavedForm) => {
    dispatch(loadForm(form));
    navigate('/preview');
  };

  const handleEditForm = (form: SavedForm) => {
    dispatch(loadForm(form));
    navigate('/create');
  };

  const handleDeleteForm = (form: SavedForm) => {
    setFormToDelete(form);
    setDeleteDialogOpen(true);
    handleCloseMenu();
  };

  const confirmDelete = () => {
    if (formToDelete) {
      dispatch(deleteFormFromStorage(formToDelete.id));
      setDeleteDialogOpen(false);
      setFormToDelete(null);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, formId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedFormId(formId);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSelectedFormId(null);
  };

  const handleSeedExamples = () => {
    dispatch(seedExampleFormsAction());
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDerivedFieldsCount = (form: SavedForm) => {
    return form.fields.filter(field => field.derivedConfig?.isDerived).length;
  };

  const selectedForm = forms.find(form => form.id === selectedFormId);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            My Forms
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your saved forms and create new ones
          </Typography>
        </Box>
        
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateNew}
          size="large"
        >
          Create New Form
        </Button>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* No Forms State */}
      {!loading && forms.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Description sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h5" gutterBottom color="text.secondary">
            No forms created yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Start building your first form or try our example forms
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateNew}
              size="large"
            >
              Create Your First Form
            </Button>
            <Button
              variant="outlined"
              onClick={handleSeedExamples}
              size="large"
            >
              Load Example Forms
            </Button>
          </Box>
        </Box>
      )}

      {/* Forms Grid */}
      {forms.length > 0 && (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: 3 
        }}>
          {forms.map((form) => (
            <Card 
              key={form.id}
              elevation={2}
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                }
              }}
            >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" component="h2" noWrap sx={{ flexGrow: 1, mr: 1 }}>
                      {form.name}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, form.id)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </Box>

                  {form.description && (
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      sx={{ 
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {form.description}
                    </Typography>
                  )}

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    <Chip
                      label={`${form.fields.length} field${form.fields.length !== 1 ? 's' : ''}`}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    
                    {getDerivedFieldsCount(form) > 0 && (
                      <Chip
                        icon={<Functions />}
                        label={`${getDerivedFieldsCount(form)} derived`}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                    )}
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                    <CalendarToday sx={{ fontSize: 16 }} />
                    <Typography variant="caption">
                      Updated {formatDate(form.updatedAt)}
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions>
                  <Button
                    size="small"
                    startIcon={<PreviewIcon />}
                    onClick={() => handlePreviewForm(form)}
                  >
                    Preview
                  </Button>
                  <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => handleEditForm(form)}
                  >
                    Edit
                  </Button>
                </CardActions>
              </Card>
          ))}
        </Box>
      )}

      {/* Floating Action Button for quick create */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
        }}
        onClick={handleCreateNew}
      >
        <AddIcon />
      </Fab>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        PaperProps={{
          style: {
            minWidth: 150,
          },
        }}
      >
        <MenuItem onClick={() => selectedForm && handlePreviewForm(selectedForm)}>
          <PreviewIcon sx={{ mr: 1 }} />
          Preview
        </MenuItem>
        <MenuItem onClick={() => selectedForm && handleEditForm(selectedForm)}>
          <EditIcon sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem 
          onClick={() => selectedForm && handleDeleteForm(selectedForm)}
          sx={{ color: 'error.main' }}
        >
          <DeleteIcon sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Form"
        message={`Are you sure you want to delete "${formToDelete?.name}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialogOpen(false)}
        confirmText="Delete"
        severity="error"
      />
    </Container>
  );
};

export default MyFormsPage;
