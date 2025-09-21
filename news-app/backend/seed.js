// seed.js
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

// ✅ Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/newsdb')
  .then(async () => {
    console.log('✅ Đã kết nối MongoDB');

    const sampleData = [
      {
        title: 'Chính phủ công bố gói hỗ trợ mới',
        shortDesc: 'Gói hỗ trợ nhằm giúp doanh nghiệp vượt qua khó khăn.',
        content: 'Nội dung bài viết dài hơn...',
        category: 'Thời sự',
        imageUrl: 'https://picsum.photos/600/300?1'
      },
      {
        title: 'Đội tuyển Việt Nam giành chiến thắng',
        shortDesc: 'Tuyển Việt Nam thắng đậm tại vòng loại.',
        content: 'Chi tiết trận đấu...',
        category: 'Thể thao',
        imageUrl: 'https://picsum.photos/600/300?2'
      },
      {
        title: 'Apple ra mắt iPhone mới',
        shortDesc: 'Mẫu iPhone mới với nhiều tính năng.',
        content: 'Chi tiết sản phẩm...',
        category: 'Công nghệ',
        imageUrl: 'https://picsum.photos/600/300?3'
      }
    ];

    for (const data of sampleData) {
      // Kiểm tra xem tiêu đề đã tồn tại chưa
      const exists = await News.findOne({ title: data.title });
      if (!exists) {
        await News.create(data);
        console.log('🆕 Thêm bài:', data.title);
      } else {
        console.log('✔ Bài đã tồn tại, bỏ qua:', data.title);
      }
    }

    console.log('🎉 Hoàn tất seed dữ liệu');
    mongoose.connection.close();
    process.exit();
  })
  .catch(err => {
    console.error('❌ Lỗi kết nối MongoDB:', err);
    process.exit(1);
  });
