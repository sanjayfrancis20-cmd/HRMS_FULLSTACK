const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const { logAction } = require('../utils/logger');

const router = express.Router();
router.use(auth);

// Get mapping employees -> teams
router.get('/', async (req, res) => {
  const orgId = req.user.organisationId;

  try {
    const [rows] = await pool.execute(
      `SELECT e.id AS employee_id, e.first_name, e.last_name,
              t.id AS team_id, t.name AS team_name
       FROM employee_teams et
       JOIN employees e ON e.id = et.employee_id
       JOIN teams t ON t.id = et.team_id
       WHERE e.organisation_id = ? AND t.organisation_id = ?`,
      [orgId, orgId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching assignments' });
  }
});

// Assign employee to team
router.post('/', async (req, res) => {
  const orgId = req.user.organisationId;
  const { employee_id, team_id } = req.body;

  try {
    await pool.execute(
      'INSERT IGNORE INTO employee_teams (employee_id, team_id) VALUES (?, ?)',
      [employee_id, team_id]
    );

    await logAction(orgId, req.user.userId, 'ASSIGNMENT_ADDED',
      `Employee ${employee_id} assigned to team ${team_id}`);

    res.status(201).json({ message: 'Assignment created' });
  } catch (err) {
    res.status(500).json({ message: 'Error creating assignment' });
  }
});

// Remove employee from team
router.delete('/', async (req, res) => {
  const orgId = req.user.organisationId;
  const { employee_id, team_id } = req.body;

  try {
    await pool.execute(
      'DELETE FROM employee_teams WHERE employee_id = ? AND team_id = ?',
      [employee_id, team_id]
    );

    await logAction(orgId, req.user.userId, 'ASSIGNMENT_REMOVED',
      `Employee ${employee_id} removed from team ${team_id}`);

    res.json({ message: 'Assignment removed' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting assignment' });
  }
});

module.exports = router;
