import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { apiService } from '../api/apiService';

const UserManagement = () => {
  // State for the form inputs
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    email: '',
    password: ''
  });

  // State for users list
  const [users, setUsers] = useState([]);
  
  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  
  // State for delete confirmation dialog
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    userId: null
  });

  // State for notifications
  const [notification, setNotification] = useState(null);
  
  // Get all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Function to fetch all users
  const fetchUsers = async () => {
    try {
      const users = await apiService.get('/users');
      setUsers(users);
      setNotification(null); // Clear any previous notification
    } catch (error) {
      console.error('Error fetching users:', error);
      setNotification({ type: 'error', message: 'Failed to load users' });
      // Don't use alert as it can cause multiple popups
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission for create/update
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (isEditing) {
        // Update existing user
        await apiService.put(`/users/${formData.id}`, {
          name: formData.name,
          email: formData.email
        });
        
        setNotification({ type: 'success', message: 'User updated successfully' });
      } else {
        // Create new user
        await apiService.post('/users', formData);
        setNotification({ type: 'success', message: 'User created successfully' });
      }
      
      // Reset form and fetch updated users list
      resetForm();
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      setNotification({ type: 'error', message: error.response?.data?.error || 'Failed to save user' });
    }
  };

  // Function to handle edit user
  const handleEditUser = (user) => {
    setFormData({
      id: user.id,
      name: user.name,
      email: user.email,
      password: '' // Don't populate password for security reasons
    });
    setIsEditing(true);
  };

  // Function to open delete confirmation dialog
  const handleDeleteClick = (userId) => {
    setDeleteDialog({
      open: true,
      userId
    });
  };

  // Function to close delete confirmation dialog
  const handleCloseDeleteDialog = () => {
    setDeleteDialog({
      open: false,
      userId: null
    });
  };

  // Function to confirm user deletion
  const handleConfirmDelete = async () => {
    try {
      await apiService.delete(`/users/${deleteDialog.userId}`);
      fetchUsers();
      handleCloseDeleteDialog();
      setNotification({ type: 'success', message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      setNotification({ type: 'error', message: 'Failed to delete user' });
    }
  };

  // Reset the form
  const resetForm = () => {
    setFormData({
      id: null,
      name: '',
      email: '',
      password: ''
    });
    setIsEditing(false);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>
      
      {notification && (
        <Paper sx={{ p: 2, mb: 3, bgcolor: notification.type === 'error' ? '#ffebee' : '#e8f5e9' }}>
          <Typography color={notification.type === 'error' ? 'error' : 'success'}>
            {notification.message}
          </Typography>
        </Paper>
      )}
      
      {/* User Form */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          {isEditing ? 'Edit User' : 'Add New User'}
        </Typography>
        
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            fullWidth
          />
          
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            fullWidth
          />
          
          {!isEditing && (
            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              required={!isEditing}
              fullWidth
            />
          )}
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              {isEditing ? 'Update User' : 'Add User'}
            </Button>
            
            {isEditing && (
              <Button type="button" variant="outlined" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
      
      {/* Users Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length > 0 ? (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      {new Date(user.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <IconButton 
                        color="primary" 
                        onClick={() => handleEditUser(user)}
                        aria-label="edit user"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        color="error" 
                        onClick={() => handleDeleteClick(user.id)}
                        aria-label="delete user"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No users found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={handleCloseDeleteDialog}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this user? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;
