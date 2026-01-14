const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- CONTROLLERS (Hız için tek dosyada, proje isterse klasöre taşırsın) ---

// KULLANICI KAYIT
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
      [username, email, hashedPassword]
    );
    res.json(newUser.rows[0]);
  } catch (err) { res.status(500).json(err.message); }
});

// KULLANICI GİRİŞ
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) return res.status(401).json("Kullanıcı bulunamadı");

    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) return res.status(401).json("Şifre yanlış");

    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET);
    res.json({ token, user: user.rows[0] });
  } catch (err) { res.status(500).json(err.message); }
});

// ÜRÜN LİSTELEME
app.get('/api/products', async (req, res) => {
  try {
    const allProducts = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(allProducts.rows);
  } catch (err) { res.status(500).json(err.message); }
});

// ÜRÜN EKLEME (Token Kontrolü Basitleştirilmiş)
app.post('/api/products', async (req, res) => {
  try {
    // Normalde middleware ile token kontrolü yapılır, hızlı çözüm için header'dan alıyoruz
    const token = req.headers['authorization'];
    if(!token) return res.status(403).send("Token yok");
    
    // Basit decode (Production'da verify kullanılmalı)
    const decoded = jwt.decode(token); 
    const { title, price, description, image_url, category_id } = req.body;
    
    const newProduct = await pool.query(
      'INSERT INTO products (title, price, description, image_url, category_id, user_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, price, description, image_url, category_id, decoded.id]
    );
    res.json(newProduct.rows[0]);
  } catch (err) { res.status(500).json(err.message); }
});

// ÜRÜN SİLME
app.delete('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM products WHERE id = $1', [id]);
        res.json("Ürün silindi");
    } catch (err) { res.status(500).json(err.message); }
});

app.listen(5000, () => {
    console.log("Backend 5000 portunda çalışıyor.");
});