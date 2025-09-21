const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const newsRoutes = require('./routes/news');

const app = express();
app.use(cors());
app.use(express.json()); // thay body-parser bằng built-in

// 🔹 Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/newsdb')
  .then(() => console.log('✅ Đã kết nối MongoDB'))
  .catch(err => console.error('❌ Lỗi kết nối MongoDB:', err));

// 🔹 Routes
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);

// 🔹 Chạy server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server chạy ở http://localhost:${PORT}`));
