const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../public'));
app.use('/src', express.static('../src'));

const pool = new Pool({
  user: 'user',
  host: 'db',
  database: 'berliner_basement',
  password: 'password',
  port: 5432,
});

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.get('/api/listings', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM listings');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.post('/api/listings', async (req, res) => {
  const { title, location, price_per_month, capacity, type } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO listings (title, location, price_per_month, capacity, type, image_url, rating, reviews, owner_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [title, location, price_per_month, capacity, type, '/placeholder.svg', 0, 0, 1]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.send('Database connection successful');
  } catch (err) {
    console.error(err);
    res.status(500).send('Database connection failed');
  }
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // TODO: Implement email sending
  console.log('Contact form submission:', { name, email, message });
  res.status(200).send('Message received');
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
