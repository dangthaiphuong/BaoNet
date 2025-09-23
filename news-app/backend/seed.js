const mongoose = require('mongoose');

// ✅ Khai báo schema News
const newsSchema = new mongoose.Schema({
  title: String,
  shortDesc: String,
  content: String,
  category: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now }
});

// ✅ Tránh lỗi khi chạy nhiều lần
const News = mongoose.models.News || mongoose.model('News', newsSchema);

// 🔹 Khai báo categories
const categories = ['Thời sự', 'Thể thao', 'Công nghệ', 'Giải trí', 'Kinh tế', 'Sức khỏe', 'Du lịch'];

// ✅ Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/newsdb')
  .then(async () => {
    console.log('✅ Đã kết nối MongoDB');
    // // 🗑️ Xóa toàn bộ dữ liệu cũ
    // await News.deleteMany({});
    // console.log('🗑️ Đã xóa tất cả bài viết cũ');

    const totalArticles = 5; // 1.000 bài
    const batchSize = 1;      // insert mỗi lần 100 bài
    let batch = [];

    for (let i = 1; i <= totalArticles; i++) {
      const title = `Bài viết mẫu số ${i}`;
      
      // Kiểm tra tồn tại bài mẫu theo title để giữ dữ liệu người dùng
      const exists = await News.findOne({ title });
      if (!exists) {
        batch.push({
          title,
          shortDesc: `Mô tả ngắn của bài viết số ${i}`,
          content: `Nội dung chi tiết của bài viết số ${i}`,
          category: categories[Math.floor(Math.random() * categories.length)],
          imageUrl: `https://picsum.photos/600/300?random=${i}`
        });
      }

      // Khi batch đủ size hoặc là bài cuối cùng thì insert
      if (batch.length === batchSize || i === totalArticles) {
        await News.insertMany(batch);
        console.log(`🆕 Đã thêm batch từ bài ${i - batch.length + 1} đến ${i}`);
        batch = [];
      }
    }

    console.log('🎉 Hoàn tất seed 1.000 bài, dữ liệu người dùng vẫn giữ nguyên');
    mongoose.connection.close();
    process.exit();
  })
  .catch(err => {
    console.error('❌ Lỗi kết nối MongoDB:', err);
    process.exit(1);
  });
