// backend/seed.js — run with: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany();
  await Product.insertMany([
    { name: 'Wireless Headphones', price: 1499, category: 'Electronics', stock: 20, description: 'Premium sound quality.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
    { name: 'Running Shoes', price: 2999, category: 'Fashion', stock: 15, description: 'Lightweight and durable.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { name: 'Backpack', price: 899, category: 'Accessories', stock: 30, description: 'Spacious 30L backpack.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
    { name: 'Mechanical Keyboard', price: 3499, category: 'Electronics', stock: 10, description: 'RGB backlit, tactile switches.', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400' },
  ]);
  console.log('Seeded!');
  process.exit();
});