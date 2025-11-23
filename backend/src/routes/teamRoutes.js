const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const { logAction } = require('../utils/logger');

const router = express.Router();
router.use(auth);

// List teams
router.get('/', async (req, res) => {
  const orgId = req.user.organisationId;
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM teams WHERE organisation_id = ?',
      [orgId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching teams' });
  }
});

// Create team
router.post('/', async (req, res) => {
  const orgId = req.user.organisationId;
  const { name, description } = req.body;

  try {
    const [result] = await pool.execute(
      'INSERT INTO teams (organisation_id, name, description) VALUES (?, ?, ?)',
      [orgId, name, description]
    );

    await logAction(orgId, req.user.userId, 'TEAM_CREATED', `Team ${result.insertId} created`);

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error creating team' });
  }
});

// Update team
router.put('/:id', async (req, res) => {
  const orgId = req.user.organisationId;
  const { id } = req.params;
  const { name, description } = req.body;

  try {
    await pool.execute(
      'UPDATE teams SET name = ?, description = ? WHERE id = ? AND organisation_id = ?',
      [name, description, id, orgId]
    );

    await logAction(orgId, req.user.userId, 'TEAM_UPDATED', `Team ${id} updated`);

    res.json({ message: 'Team updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating team' });
  }
});

// Delete team
router.delete('/:id', async (req, res) => {
  const orgId = req.user.organisationId;
  const { id } = req.params;

  try {
    await pool.execute(
      'DELETE FROM teams WHERE id = ? AND organisation_id = ?',
      [id, orgId]
    );

    await logAction(orgId, req.user.userId, 'TEAM_DELETED', `Team ${id} deleted`);

    res.json({ message: 'Team deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting team' });
  }
});

module.exports = router;
