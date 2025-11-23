const pool = require('../config/db');

async function logAction(organisationId, userId, action, details) {
  try {
    await pool.execute(
      'INSERT INTO logs (organisation_id, user_id, action, details) VALUES (?, ?, ?, ?)',
      [organisationId, userId || null, action, details || null]
    );
  } catch (err) {
    console.error('Error writing log:', err.message);
  }
}

module.exports = { logAction };
