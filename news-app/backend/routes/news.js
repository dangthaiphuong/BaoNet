// routes/news.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const auth = require('../middleware/auth'); // middleware xác thực
const News = require('../models/News');

// ---- DELETE /news/:id ----
// Đặt DELETE trước GET /:id để tránh 404
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'ID không hợp lệ' });

    const news = await News.findById(id);
    if (!news) return res.status(404).json({ message: 'Không tìm thấy bài viết' });

    if (news.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền xóa bài viết này' });
    }

    await News.findByIdAndDelete(id);
    return res.json({ message: 'Xóa thành công' });
  } catch (err) {
    console.error('DELETE /news/:id error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

// ---- PUT /news/:id ----
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, shortDesc, content, category, imageUrl } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'ID không hợp lệ' });
    if (!title || !content || !category) return res.status(400).json({ message: 'Vui lòng nhập đủ tiêu đề, nội dung và danh mục' });

    const news = await News.findById(id);
    if (!news) return res.status(404).json({ message: 'Không tìm thấy bài viết' });

    if (news.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền sửa bài viết này' });
    }

    news.title = title;
    news.shortDesc = shortDesc;
    news.content = content;
    news.category = category;
    news.imageUrl = imageUrl;

    await news.save();
    return res.json(news);
  } catch (err) {
    console.error('PUT /news/:id error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

// ---- GET /news/mine ----
router.get('/mine', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) return res.status(401).json({ message: 'Token không hợp lệ' });

    let q = '';
    if (req.query.q && typeof req.query.q === 'string') q = req.query.q.trim();

    const filter = { author: userId };
    if (q) filter.title = new RegExp(q, 'i');

    const news = await News.find(filter).sort({ createdAt: -1 });
    return res.json(news);
  } catch (err) {
    console.error('GET /news/mine error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

// ---- GET /news ----
router.get('/', async (req, res) => {
  try {
    let q = '';
    if (req.query.q && typeof req.query.q === 'string') q = req.query.q.trim();

    const filter = q ? { title: new RegExp(q, 'i') } : {};
    const news = await News.find(filter).sort({ createdAt: -1 }).populate('author', 'username');

    return res.json(news);
  } catch (err) {
    console.error('GET /news error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

// ---- GET /news/:id ----
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'ID không hợp lệ' });

    const news = await News.findById(id).populate('author', 'username');
    if (!news) return res.status(404).json({ message: 'Không tìm thấy bài viết' });

    return res.json(news);
  } catch (err) {
    console.error('GET /news/:id error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

// ---- POST /news ----
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) return res.status(401).json({ message: 'Token không hợp lệ' });

    const { title, shortDesc, content, category, imageUrl } = req.body;
    if (!title || !content || !category) return res.status(400).json({ message: 'Vui lòng nhập đủ tiêu đề, nội dung và danh mục' });

    const news = new News({ title, shortDesc, content, category, imageUrl, author: userId });
    await news.save();
    return res.status(201).json(news);
  } catch (err) {
    console.error('POST /news error:', err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
