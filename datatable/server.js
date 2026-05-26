const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'internship',
  password: 'Shovaan345',
  port: 5432,
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT name, email, country FROM users');
    res.json({ data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
