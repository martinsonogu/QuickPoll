const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS polls (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      is_closed BOOLEAN DEFAULT FALSE
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS options (
      id SERIAL PRIMARY KEY,
      poll_id INTEGER REFERENCES polls(id) ON DELETE CASCADE,
      text TEXT NOT NULL,
      votes INTEGER DEFAULT 0
    );
  `);

  console.log('Database initialized');
}

app.get('/polls', async (req, res) => {
  const polls = await pool.query('SELECT * FROM polls ORDER BY id DESC');

  const result = [];

  for (const poll of polls.rows) {
    const options = await pool.query(
      'SELECT * FROM options WHERE poll_id = $1 ORDER BY id ASC',
      [poll.id]
    );

    result.push({
      ...poll,
      options: options.rows
    });
  }

  res.json(result);
});

app.post('/polls', async (req, res) => {
  const { title, options } = req.body;

  const pollResult = await pool.query(
    'INSERT INTO polls(title) VALUES($1) RETURNING *',
    [title]
  );

  const poll = pollResult.rows[0];

  for (const option of options) {
    await pool.query(
      'INSERT INTO options(poll_id, text) VALUES($1, $2)',
      [poll.id, option]
    );
  }

  res.json({ message: 'Poll created' });
});

app.post('/vote', async (req, res) => {
  const { optionId } = req.body;

  await pool.query(
    'UPDATE options SET votes = votes + 1 WHERE id = $1',
    [optionId]
  );

  res.json({ message: 'Vote counted' });
});

app.post('/polls/:id/close', async (req, res) => {
  await pool.query(
    'UPDATE polls SET is_closed = TRUE WHERE id = $1',
    [req.params.id]
  );

  res.json({ message: 'Poll closed' });
});

async function start() {
  await initDb();
  app.listen(3000, () => {
    console.log('Server running on port 3000');
  });
}

start();