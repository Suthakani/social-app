import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = Router();
const session = (user) => ({
  username: user.username,
  token: jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' }),
});
router.post('/signup', async (req, res) => {
  const { username = '', email = '', password = '' } = req.body ?? {};
  if (!String(username).trim() || !/^\S+@\S+\.\S+$/.test(email) || String(password).length < 6)
    return res.status(400).json({ message: 'Enter a username, valid email and 6+ character password' });
  try {
    const user = await User.create({ username, email, password: await bcrypt.hash(String(password), 10) });
    res.status(201).json(session(user));
  } catch (err) {
    if (err.code !== 11000) throw err;
    res.status(409).json({ message: 'Username or email is already taken' });
  }
});
router.post('/login', async (req, res) => {
  const { email = '', password = '' } = req.body ?? {};
  const user = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(400).json({ message: 'Wrong email or password' });
  res.json(session(user));
});
export default router;
