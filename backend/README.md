# R&D Management System - Backend API

Flask backend cho hệ thống quản lý R&D của GC Food.

## Cấu Trúc Thư Mục

```
backend/
├── app.py                          # Entry point chính
├── requirements.txt                # Python dependencies
├── RD_Database_Complete_Rich.xlsx  # Database Excel
└── src/
    ├── main.py                     # Flask app với CORS
    ├── models/                     # Data models
    │   ├── rd_models.py
    │   └── user.py
    ├── routes/                     # API routes
    │   ├── rd_routes.py
    │   └── user.py
    ├── database/                   # SQLite database
    │   └── app.db
    └── static/                     # Static files
```

## Cài Đặt

### 1. Tạo Virtual Environment

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# hoặc
venv\Scripts\activate     # Windows
```

### 2. Cài Đặt Dependencies

```bash
pip install -r requirements.txt
```

### 3. Chạy Development Server

```bash
python app.py
```

Server sẽ chạy tại `http://localhost:5000`

## API Endpoints

### Projects
- `GET /api/projects` - Lấy danh sách dự án
- `POST /api/projects` - Tạo dự án mới
- `PUT /api/projects/<id>` - Cập nhật dự án
- `DELETE /api/projects/<id>` - Xóa dự án

### Recipes
- `GET /api/recipes` - Lấy danh sách công thức
- `POST /api/recipes` - Tạo công thức mới
- `PUT /api/recipes/<id>` - Cập nhật công thức
- `DELETE /api/recipes/<id>` - Xóa công thức

### Tests
- `GET /api/tests` - Lấy danh sách thử nghiệm
- `POST /api/tests` - Tạo thử nghiệm mới
- `PUT /api/tests/<id>` - Cập nhật thử nghiệm
- `DELETE /api/tests/<id>` - Xóa thử nghiệm

### Ingredients
- `GET /api/ingredients` - Lấy danh sách nguyên liệu
- `POST /api/ingredients` - Tạo nguyên liệu mới
- `PUT /api/ingredients/<id>` - Cập nhật nguyên liệu
- `DELETE /api/ingredients/<id>` - Xóa nguyên liệu

### Suppliers
- `GET /api/suppliers` - Lấy danh sách nhà cung cấp
- `POST /api/suppliers` - Tạo nhà cung cấp mới
- `PUT /api/suppliers/<id>` - Cập nhật nhà cung cấp
- `DELETE /api/suppliers/<id>` - Xóa nhà cung cấp

### Users
- `GET /api/users` - Lấy danh sách người dùng
- `POST /api/users` - Tạo người dùng mới
- `PUT /api/users/<id>` - Cập nhật người dùng
- `DELETE /api/users/<id>` - Xóa người dùng

### Tasks
- `GET /api/tasks` - Lấy danh sách công việc
- `POST /api/tasks` - Tạo công việc mới
- `PUT /api/tasks/<id>` - Cập nhật công việc
- `DELETE /api/tasks/<id>` - Xóa công việc

### Equipment
- `GET /api/equipment` - Lấy danh sách thiết bị
- `POST /api/equipment` - Tạo thiết bị mới
- `PUT /api/equipment/<id>` - Cập nhật thiết bị
- `DELETE /api/equipment/<id>` - Xóa thiết bị

### Costs
- `GET /api/costs` - Lấy danh sách chi phí
- `POST /api/costs` - Tạo chi phí mới
- `PUT /api/costs/<id>` - Cập nhật chi phí
- `DELETE /api/costs/<id>` - Xóa chi phí

## CORS Configuration

Backend đã được cấu hình CORS để cho phép frontend kết nối từ:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (React dev server)
- Production URLs

## Database

Hệ thống sử dụng Excel file (`RD_Database_Complete_Rich.xlsx`) làm database chính với 10 sheets:
1. Projects (47 columns)
2. Recipes (36 columns)
3. Tests (26 columns)
4. Ingredients (26 columns)
5. Suppliers (29 columns)
6. Users (21 columns)
7. Tasks (26 columns)
8. Equipment (15 columns)
9. Costs (12 columns)
10. Recipe_Ingredients (junction table)

## Production Deployment

Để deploy lên production:

1. Set environment variables:
```bash
export FLASK_ENV=production
export PORT=5000
```

2. Sử dụng production WSGI server (gunicorn):
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Troubleshooting

### Port đã được sử dụng
```bash
# Tìm process đang dùng port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### CORS errors
Kiểm tra CORS configuration trong `src/main.py` và đảm bảo frontend URL được thêm vào allowed origins.

### Database errors
Đảm bảo file `RD_Database_Complete_Rich.xlsx` tồn tại trong thư mục backend.

