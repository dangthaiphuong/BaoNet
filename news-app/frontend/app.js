const API_URL = 'http://localhost:3000/api';
const token = localStorage.getItem('token');
let allNews = []; // lưu toàn bộ tin để filter

document.addEventListener('DOMContentLoaded', () => {
  // Ẩn/hiện nút đăng xuất + form đăng bài
  if (token) {
    const logoutBtn = document.getElementById('logoutBtn');
    const postSection = document.getElementById('post-section');
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (postSection) postSection.style.display = 'block';
  } else {
    const logoutBtn = document.getElementById('logoutBtn');
    const postSection = document.getElementById('post-section');
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (postSection) postSection.style.display = 'none';
  }

  // Load tin tức
  loadNews();

  // Submit form đăng bài
  const postForm = document.getElementById('postForm');
  if (postForm) {
    postForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await postNews();
    });
  }
});

// ✅ Lấy và render tin tức
async function loadNews() {
  try {
    const res = await fetch(`${API_URL}/news`);
    if (!res.ok) throw new Error('Không thể lấy dữ liệu');
    const data = await res.json();
    allNews = data; // lưu toàn bộ dữ liệu
    renderNews(data);
  } catch (err) {
    console.error('Lỗi load tin:', err);
  }
}

// ✅ Render tất cả tin tức dọc, căn giữa
function renderNews(data) {
  const newsList = document.getElementById('news-list');
  if (!newsList) return;

  if (data.length === 0) {
    newsList.innerHTML = '<p>Chưa có tin</p>';
    return;
  }

  newsList.innerHTML = data.map(n => `
    <div class="news-item">
      ${n.imageUrl ? `<img src="${n.imageUrl}" alt="${n.title}">` : ''}
      <h2>${n.title}</h2>
      <p>${n.shortDesc || ''}</p>
      <small>${new Date(n.createdAt).toLocaleString()} - ${n.author?.username || 'Ẩn danh'}</small>
    </div>
  `).join('');
}

// ✅ Lọc theo danh mục
function showCategory(category) {
  const filtered = allNews.filter(n => n.category === category);
  renderNews(filtered);
}

// ✅ Đăng bài mới
async function postNews() {
  const title = document.getElementById('title').value;
  const shortDesc = document.getElementById('shortDesc').value;
  const content = document.getElementById('content').value;
  const category = document.getElementById('category').value;
  const imageUrl = document.getElementById('imageUrl').value;

  try {
    const res = await fetch(`${API_URL}/news`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ title, shortDesc, content, category, imageUrl })
    });
    const data = await res.json();
    if (res.ok) {
      alert('Đăng bài thành công!');
      document.getElementById('postForm').reset();
      loadNews();
    } else {
      alert(data.message || 'Đăng bài thất bại. Hãy đăng nhập lại!');
    }
  } catch (err) {
    alert('Lỗi kết nối server.');
    console.error(err);
  }
}

// ✅ Đăng xuất
function logout() {
  localStorage.removeItem('token');
  alert('Đã đăng xuất');
  location.reload();
}
