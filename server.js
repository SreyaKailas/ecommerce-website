const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve HTML, CSS, JS

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: '#',
  password: '#',
  database: 'ecommerce'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL!');
});

// Signup Route
app.post('/signup', (req, res) => {
  const { email_id, password, username } = req.body;
  console.log("Received Signup Data:", req.body);

  const sql = 'INSERT INTO sign_in (username, email_id, password) VALUES (?, ?, ?)';
  db.query(sql, [username, email_id, password], (err, result) => {
    if (err) {
      console.error('Signup error:', err);
      return res.status(500).json({ message: 'Signup failed!' });
    }
    return res.status(200).json({ message: 'Signup successful!' });
  });
});

// Login Route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM sign_in WHERE (username = ? OR email_id = ?) AND password = ?';
  db.query(sql, [username, username, password], (err, results) => {
    if (err) {
      console.error('Login error:', err);
      return res.status(500).json({ message: 'Login failed!' });
    }
    if (results.length > 0) {
      return res.status(200).json({ message: 'Login successful!' });
    } else {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

// Fetch Women Clothing Products
app.get('/api/women', (req, res) => {
  const query = 'SELECT name, price, description, image_url FROM women'; // Query the correct columns from your table
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching data:', err);
      res.status(500).send('Error fetching products');
    } else {
      const formatted = results.map(item => ({
        name: item.name,
        price: item.price,
        description: item.description,
        image: item.image_url  // important!
      }));
      res.json(formatted);
    }
  });
});

// Serve Women Page
app.get('/women', (req, res) => {
  res.sendFile(path.join(__dirname, 'women.html'));
});

// Fetch Men Clothing Products
app.get('/api/men', (req, res) => {
  const query = 'SELECT name, price, description, image_url FROM men';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching men products:', err);
      res.status(500).send('Error fetching men products');
    } else {
      res.json(results);
    }
  });
});

// Serve Men Page
app.get('/men', (req, res) => {
  res.sendFile(path.join(__dirname, 'men.html'));
});


// Fetch Accessories
// Route to get accessories products
app.get("/api/accessories", (req, res) => {
  const sql = "SELECT name, price, description, image_url FROM accessories";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching accessories:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// Serve Accessories Page
app.get('/accessories', (req, res) => {
  res.sendFile(path.join(__dirname, 'accessories.html'));
});

/// 💾 POST route to add product to cart
app.post('/add-to-cart', (req, res) => {  
  const { username, product_name, price, quantity } = req.body;

  console.log("Received add-to-cart request:", req.body); // Log for debugging

  const query = 'INSERT INTO cart (username, product_name, price, quantity) VALUES (?, ?, ?, ?)';
  db.query(query, [username, product_name, price, quantity], (err, result) => {
    if (err) {
      console.error('Error inserting into cart:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    res.json({ success: true, message: 'Item added to cart' });
  });
});

app.get('/get-cart/:username', (req, res) => {
  const username = req.params.username;
  const sql = 'SELECT * FROM cart WHERE username = ?';

  db.query(sql, [username], (err, results) => {
    if (err) {
      console.error('Error fetching cart:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    res.json(results);
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
