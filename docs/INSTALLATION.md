# Hướng dẫn Cài đặt GC Food R&D Management System

## Yêu cầu Hệ thống

Trước khi cài đặt, đảm bảo hệ thống của bạn có các yêu cầu sau:

### Phần mềm bắt buộc
- **Node.js**: Phiên bản 18.0 trở lên
- **npm**: Đi kèm với Node.js (phiên bản 8.0+)
- **Git**: Để clone repository

### Phần mềm khuyến nghị
- **pnpm**: Package manager nhanh hơn npm
- **VS Code**: IDE với extensions cho React development
- **Chrome DevTools**: Để debugging

## Cài đặt Từng bước

### Bước 1: Clone Repository
```bash
git clone https://github.com/anhvu0705/GCF-RnD.git
cd GCF-RnD
```

### Bước 2: Cài đặt Dependencies
```bash
# Sử dụng npm
npm install

# Hoặc sử dụng pnpm (khuyến nghị)
pnpm install
```

### Bước 3: Cấu hình Environment
Tạo file `.env.local` trong thư mục root:
```env
VITE_APP_NAME=GC Food R&D Management
VITE_APP_VERSION=1.0.0
```

### Bước 4: Chạy Development Server
```bash
# Sử dụng npm
npm run dev

# Hoặc sử dụng pnpm
pnpm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:5173

## Build cho Production

### Build Static Files
```bash
# Sử dụng npm
npm run build

# Hoặc sử dụng pnpm
pnpm run build
```

Files build sẽ được tạo trong thư mục `dist/`

### Preview Production Build
```bash
# Sử dụng npm
npm run preview

# Hoặc sử dụng pnpm
pnpm run preview
```

## Deployment Options

### Option 1: Static Hosting (Vercel, Netlify)
1. Connect GitHub repository to hosting platform
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push

### Option 2: Manual Deployment
1. Build project: `npm run build`
2. Upload `dist/` folder to web server
3. Configure web server to serve static files

### Option 3: Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Troubleshooting

### Common Issues

**Port 5173 đã được sử dụng:**
```bash
# Thay đổi port
npm run dev -- --port 3000
```

**Node.js version không tương thích:**
```bash
# Kiểm tra version
node --version

# Cập nhật Node.js nếu cần
```

**Dependencies installation failed:**
```bash
# Xóa node_modules và reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

**Build failed:**
```bash
# Kiểm tra lỗi syntax
npm run lint

# Clear cache và rebuild
npm run clean
npm run build
```

## Database Setup

### Import Sample Data
1. Mở file `database/RD_Database_Complete_Rich.xlsx`
2. Review sample data structure
3. Customize data theo nhu cầu công ty
4. Save và reference trong application

### Connect Real Database (Future)
Để kết nối database thực tế, cần implement:
- Backend API endpoints
- Database connection (MySQL, PostgreSQL, etc.)
- Authentication system
- Data validation

## Development Guidelines

### Code Structure
- Components trong `src/App.jsx`
- Styles trong `src/App.css`
- Assets trong `public/`
- Documentation trong `docs/`

### Best Practices
- Sử dụng TypeScript cho type safety
- Implement proper error handling
- Add unit tests với Vitest
- Follow React best practices

### Performance Optimization
- Code splitting cho large components
- Lazy loading cho heavy modules
- Optimize bundle size
- Implement caching strategies

## Support

Nếu gặp vấn đề trong quá trình cài đặt:

1. Kiểm tra documentation
2. Search trong GitHub Issues
3. Tạo new issue với detailed description
4. Liên hệ development team

## Next Steps

Sau khi cài đặt thành công:

1. Explore tất cả 10 modules
2. Test CRUD operations
3. Customize theo nhu cầu công ty
4. Train team sử dụng system
5. Plan cho production deployment

Chúc bạn thành công với GC Food R&D Management System!

