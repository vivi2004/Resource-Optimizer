import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import User from './models/User.js';
import Subscription from './models/Subscription.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Authentication Middleware
const protect = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// -- AUTH ROUTES --

// @route   POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  const { email, password, companyName } = req.body;
  
  if(!email || !password || !companyName) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ email, password, companyName });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: 3600 });
    
    // Create some initial dummy subscriptions specifically for this user to avoid a blank slate initially if preferred
    // We will let the frontend query and see empty, or add a default
    // For now we do not seed data, it's real data

    res.json({
      token,
      user: { id: user._id, email: user.email, companyName: user.companyName, annualBudget: user.annualBudget }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// @route   POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Please enter all fields' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'User does not exist' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: 3600 });
    
    res.json({
      token,
      user: { id: user._id, email: user.email, companyName: user.companyName, annualBudget: user.annualBudget }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// @route   GET /api/auth/user
app.get('/api/auth/user', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// -- SUBSCRIPTION ROUTES --

// @route   GET /api/subscriptions
app.get('/api/subscriptions', protect, async (req, res) => {
  try {
    const subs = await Subscription.find({ companyId: req.user.id });
    res.json(subs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// @route   POST /api/subscriptions
app.post('/api/subscriptions', protect, async (req, res) => {
  try {
    const newSub = new Subscription({
      companyId: req.user.id,
      ...req.body
    });
    const savedSub = await newSub.save();
    res.json(savedSub);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// @route   DELETE /api/subscriptions/:id
app.delete('/api/subscriptions/:id', protect, async (req, res) => {
  try {
    await Subscription.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Subscription deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
}

export default app;
