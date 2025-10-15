require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const { OAuth2Client } = require('google-auth-library');

const app = express();
const port = 3000;

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

app.use(cors());
app.use(express.json());
app.use(express.static('../public'));
app.use('/src', express.static('../src'));

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.post('/api/auth/google', async (req, res) => {
  const { token } = req.body;
  try {
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { sub, email, name, picture } = payload;

    let user = await pool.query('SELECT * FROM users WHERE google_id = $1', [sub]);

    if (user.rows.length === 0) {
      // Create a new user
      const newUser = await pool.query(
        'INSERT INTO users (google_id, email, full_name, avatar_url) VALUES ($1, $2, $3, $4) RETURNING *',
        [sub, email, name, picture]
      );
      user = newUser;
    }

    // TODO: Create a session and return a session token
    res.status(200).json({ user: user.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(401).send('Invalid token');
  }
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

// Get all conversations for a user
app.get('/api/conversations/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const { rows } = await pool.query(`
      SELECT DISTINCT c.id, c.updated_at,
        u.id as other_user_id, u.full_name as other_user_name, u.email as other_user_email,
        (SELECT content FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message,
        (SELECT created_at FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message_time,
        (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id AND m.sender_id != $1 AND m.read_at IS NULL) as unread_count
      FROM conversations c
      JOIN conversation_participants cp ON c.id = cp.conversation_id
      JOIN conversation_participants cp2 ON c.id = cp2.conversation_id
      JOIN users u ON cp2.user_id = u.id
      WHERE cp.user_id = $1 AND cp2.user_id != $1
      ORDER BY c.updated_at DESC
    `, [userId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get messages for a conversation
app.get('/api/conversations/:conversationId/messages', async (req, res) => {
  const { conversationId } = req.params;
  try {
    const { rows } = await pool.query(`
      SELECT m.*, u.full_name as sender_name
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.conversation_id = $1
      ORDER BY m.created_at ASC
    `, [conversationId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Send a message
app.post('/api/messages', async (req, res) => {
  const { conversationId, senderId, recipientId, content } = req.body;
  
  try {
    let convId = conversationId;
    
    // If no conversation exists, create one
    if (!convId) {
      const { rows: convRows } = await pool.query(
        'INSERT INTO conversations DEFAULT VALUES RETURNING id'
      );
      convId = convRows[0].id;
      
      // Add participants
      await pool.query(
        'INSERT INTO conversation_participants (conversation_id, user_id) VALUES ($1, $2), ($1, $3)',
        [convId, senderId, recipientId]
      );
    }
    
    // Insert message
    const { rows } = await pool.query(
      'INSERT INTO messages (conversation_id, sender_id, content) VALUES ($1, $2, $3) RETURNING *',
      [convId, senderId, content]
    );
    
    // Update conversation timestamp
    await pool.query(
      'UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [convId]
    );
    
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Mark messages as read
app.put('/api/conversations/:conversationId/read', async (req, res) => {
  const { conversationId } = req.params;
  const { userId } = req.body;
  
  try {
    await pool.query(
      'UPDATE messages SET read_at = CURRENT_TIMESTAMP WHERE conversation_id = $1 AND sender_id != $2 AND read_at IS NULL',
      [conversationId, userId]
    );
    res.status(200).send('Messages marked as read');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});