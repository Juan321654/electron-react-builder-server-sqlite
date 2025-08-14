const express = require('express');
const router = express.Router();
const db = require('../models');
const User = db.User;

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'createdAt', 'updatedAt']
    });
    res.json(users);
  } catch (error) {
    console.error('Error getting users:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch users' });
  }
});

// GET a specific user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ['id', 'name', 'email', 'createdAt', 'updatedAt']
    });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error(`Error getting user ${req.params.id}:`, error);
    res.status(500).json({ error: error.message || 'Failed to fetch user' });
  }
});

// POST create a new user
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    
    const user = await User.create({
      name,
      email,
      password // In a real application, you should hash this!
    });
    
    // Return user without password
    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    
    res.status(201).json(userResponse);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(400).json({ error: error.message || 'Failed to create user' });
  }
});

// PUT update a user
router.put('/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const id = req.params.id;
    
    // Find the user first
    const user = await User.findByPk(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Update user properties
    await user.update({ 
      name: name || user.name, 
      email: email || user.email,
      // Don't update password here unless specifically handling password updates
    });
    
    // Return updated user without password
    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    
    res.json(userResponse);
  } catch (error) {
    console.error(`Error updating user ${req.params.id}:`, error);
    res.status(400).json({ error: error.message || 'Failed to update user' });
  }
});

// DELETE a user
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    
    // Find the user first
    const user = await User.findByPk(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Delete the user
    await user.destroy();
    
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(`Error deleting user ${req.params.id}:`, error);
    res.status(500).json({ error: error.message || 'Failed to delete user' });
  }
});

module.exports = router;
