// models/News.js
const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  shortDesc: String,
  content: String,
  category: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

const News = mongoose.models.News || mongoose.model('News', newsSchema);

module.exports = News;
