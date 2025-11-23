const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const orgId = req.user.organisationId;

  try {
    const [rows] = await pool.execute(
      `SELECT l.*, u.email AS user_email
       FROM logs l
       LEFT JOIN users u ON u.id = l.user_id
       WHERE l.organisation_id = ?
       ORDER BY l.created_at DESC
       LIMIT 200`,
      [orgId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching logs' });
  }
});

module.exports = router;
