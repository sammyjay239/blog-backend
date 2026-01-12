import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Get own profile
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update own profile
router.put('/', auth, async (req, res) => {
  try {
    const updates = {};
    if (req.body.firstname) updates.firstname = req.body.firstname;
      if (req.body.lastname) updates.lastname = req.body.lastname;
    if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      updates,
      { new: true, select: '-password' }
    );

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Profile updated', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
