const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { logAction } = require('../utils/logger');

const router = express.Router();

// Create organisation + admin user
router.post('/register-organisation', async (req, res) => {
  const { orgName, email, password } = req.body;
  if (!orgName || !email || !password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  try {
    const [orgResult] = await pool.execute(
      'INSERT INTO organisations (name) VALUES (?)',
      [orgName]
    );

    const orgId = orgResult.insertId;
    const hash = await bcrypt.hash(password, 10);

    const [userResult] = await pool.execute(
      'INSERT INTO users (organisation_id, email, password_hash) VALUES (?, ?, ?)',
      [orgId, email, hash]
    );

    await logAction(orgId, userResult.insertId, 'ORG_CREATED', `Organisation ${orgName} created with admin ${email}`);

    res.status(201).json({ message: 'Organisation and admin created. Please login.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error registering organisation' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        organisationId: user.organisation_id,
        email: user.email
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    await logAction(user.organisation_id, user.id, 'USER_LOGIN', `User ${user.email} logged in`);

    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Login error' });
  }
});

// (Optional) Logout just logs the action on client request
router.post('/logout', async (req, res) => {
  const { organisationId, userId, email } = req.body;
  await logAction(organisationId, userId, 'USER_LOGOUT', `User ${email} logged out`);
  res.json({ message: 'Logged out (client should clear token)' });
});

module.exports = router;
