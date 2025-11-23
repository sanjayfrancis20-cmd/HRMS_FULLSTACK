const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const { logAction } = require('../utils/logger');

const router = express.Router();
router.use(auth);

// List employees
router.get('/', async (req, res) => {
  const orgId = req.user.organisationId;
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM employees WHERE organisation_id = ?',
      [orgId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching employees' });
  }
});

// Create employee
router.post('/', async (req, res) => {
  const orgId = req.user.organisationId;
  const { first_name, last_name, email, job_title, status } = req.body;

  try {
    const [result] = await pool.execute(
      `INSERT INTO employees (organisation_id, first_name, last_name, email, job_title, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [orgId, first_name, last_name, email, job_title, status || 'active']
    );

    await logAction(orgId, req.user.userId, 'EMPLOYEE_CREATED', `Employee ${result.insertId} created`);

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error creating employee' });
  }
});

// Update employee
router.put('/:id', async (req, res) => {
  const orgId = req.user.organisationId;
  const { id } = req.params;
  const { first_name, last_name, email, job_title, status } = req.body;

  try {
    await pool.execute(
      `UPDATE employees
       SET first_name = ?, last_name = ?, email = ?, job_title = ?, status = ?
       WHERE id = ? AND organisation_id = ?`,
      [first_name, last_name, email, job_title, status, id, orgId]
    );

    await logAction(orgId, req.user.userId, 'EMPLOYEE_UPDATED', `Employee ${id} updated`);

    res.json({ message: 'Employee updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating employee' });
  }
});

// Delete employee
router.delete('/:id', async (req, res) => {
  const orgId = req.user.organisationId;
  const { id } = req.params;

  try {
    await pool.execute(
      'DELETE FROM employees WHERE id = ? AND organisation_id = ?',
      [id, orgId]
    );

    await logAction(orgId, req.user.userId, 'EMPLOYEE_DELETED', `Employee ${id} deleted`);

    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting employee' });
  }
});

module.exports = router;
