#  News App

Ứng dụng web quản lý tin tức viết bằng **Node.js + Express + MongoDB**.

---

## 1. Yêu cầu môi trường

Cần cài trước:

- **Node.js** (>=14) → [Tải tại đây](https://nodejs.org/)
- **MongoDB Community Server** (>=5.0) → [Tải tại đây](https://www.mongodb.com/try/download/community)
- **MongoDB Database Tools** (nếu muốn dùng mongodump/mongorestore) → [Tải tại đây](https://www.mongodb.com/try/download/database-tools)

## 2. Cài đặt dự án

Giải nén thư mục dự án (ví dụ `news-app/`).
Mở **Terminal  tại thư mục đó và chạy:

npm install

Lệnh này sẽ cài các package Node.js cần thiết.
## 3. Chạy ứng dụng
node server.js
Mặc định ứng dụng chạy tại:
[http://localhost:3000](http://localhost:3000)

## 4. Khôi phục database từ backup (nếu có file backup_folder)
có file `backup_folder` (do em gửi kèm)
Ví dụ: mongorestore --db newsdb C:\Users\dangt\news-app\backup_folder\newsdb


## 5. Tóm tắt các bước chạy nhanh

1. Cài Node.js + MongoDB (+ Database Tools nếu khôi phục DB).
2. Mở terminal trong thư mục `news-app/`.
3. Chạy `npm install`.
4. Chạy `node seed.js` (hoặc `mongorestore` nếu muốn khôi phục DB).
5. Chạy `node server.js`.
6. Mở [http://localhost:3000](http://localhost:3000).

## 6. Cấu trúc thư mục

```bash
news-app/
│
├── backup/               # Backup database MongoDB
│   └── newsdb/           
│       ├── news.bson
│       ├── users.bson
│       ├── news.metadata.json
│       ├── users.metadata.json
│       └── prelude.json
│
├── backend/              # Code backend (Express + MongoDB)
│   ├── middleware/
│   ├── models/
│   │   ├── news.js
│   │   └── user.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── news.js
│   ├── seed.js
│   └── server.js
│
├── frontend/             # Giao diện người dùng
│   ├── img/              # Hình ảnh giao diện
│   ├── js/               # File JavaScript frontend
│   ├── app.js
│   ├── article.html
│   ├── dashboard.css
│   ├── index.html
│   ├── login.html
│   ├── post.html
│   ├── register.html
│   └── styles.css
│
├── node_modules/         # Thư viện cài bằng npm
├── package.json
├── package-lock.json
└── README.md
