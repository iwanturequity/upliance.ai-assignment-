import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Build, Preview, Folder } from '@mui/icons-material';

const Header: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Form Builder
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            component={RouterLink}
            to="/create"
            color="inherit"
            startIcon={<Build />}
            variant={isActive('/create') ? 'outlined' : 'text'}
            sx={{ 
              color: 'white',
              borderColor: isActive('/create') ? 'white' : 'transparent'
            }}
          >
            Create
          </Button>
          
          <Button
            component={RouterLink}
            to="/preview"
            color="inherit"
            startIcon={<Preview />}
            variant={isActive('/preview') ? 'outlined' : 'text'}
            sx={{ 
              color: 'white',
              borderColor: isActive('/preview') ? 'white' : 'transparent'
            }}
          >
            Preview
          </Button>
          
          <Button
            component={RouterLink}
            to="/myforms"
            color="inherit"
            startIcon={<Folder />}
            variant={isActive('/myforms') ? 'outlined' : 'text'}
            sx={{ 
              color: 'white',
              borderColor: isActive('/myforms') ? 'white' : 'transparent'
            }}
          >
            My Forms
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
