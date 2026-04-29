# DangNguyenMinhHoang_test1_web95

Project backend cho bài kiểm tra giữa kỳ môn Web Fullstack.

## Cách chạy project

Cài thư viện:

```bash
npm install
```

Tạo file `.env` ở thư mục gốc của project và thêm nội dung sau:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/test1_midterm
```

Chạy server:

```bash
npm start
```

Server chạy ở:

```text
http://localhost:3000
```

## Các API chính

```text
POST /users/register
POST /users/login
POST /posts?apiKey=<apiKey>
PUT /posts/:id?apiKey=<apiKey>
PATCH /posts/:id?apiKey=<apiKey>
```

Lưu ý: file `.env` chỉ dùng để chạy project trên máy cá nhân, không đưa file này lên github.
