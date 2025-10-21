# GC Food R&D Management System

🚀 **Hệ thống quản lý nghiên cứu và phát triển sản phẩm cho ngành thực phẩm**

## 📋 Tổng quan

GC Food R&D Management System là một webapp hoàn chỉnh được thiết kế đặc biệt cho việc quản lý toàn bộ chu trình nghiên cứu và phát triển sản phẩm trong ngành thực phẩm, đặc biệt là các sản phẩm thạch, đồ uống và thực phẩm chức năng.

## ✨ Tính năng chính

### 🏠 Dashboard
- Tổng quan metrics với real-time data
- Interactive charts (Pie + Bar) với Recharts
- Recent tests tracking với star ratings
- Summary KPIs: Projects, Recipes, Tests, Budget

### 📁 Quản lý Dự án (Projects)
- **CRUD hoàn chỉnh** với 47 trường thông tin chi tiết
- **4-tab modal**: Thông tin cơ bản, Kinh doanh, Thị trường, Kỹ thuật
- **Business analysis**: Market size, competitors, ROI calculations
- **Progress tracking** với visual progress bars
- **Search & Filter** real-time

### 🧪 Quản lý Công thức (Recipes)
- **Technical specifications** đầy đủ: pH, Brix, texture, color
- **Nutrition facts**: Calories, protein, carbs, fat
- **4-tab modal**: Cơ bản, Dinh dưỡng, Kỹ thuật, Quy trình
- **Cost analysis** per unit
- **Version control** cho recipes

### 🔬 Quản lý Thử nghiệm (Tests)
- **3-tab modal**: Thông tin cơ bản, Protocol, Kết quả
- **Standard protocols**: ISO 8589, ASTM F1980, HPLC, TCVN
- **Score system** (0-5) với detailed results
- **Equipment tracking** và methodology documentation
- **Recommendations** và improvement suggestions

### 📦 Quản lý Nguyên liệu (Ingredients)
- **Nutritional profiles** hoàn chỉnh
- **Stock management** với min stock alerts
- **Certifications tracking**: Halal, Kosher, Organic, No Allergen
- **Supplier relationships** và cost tracking

### 🏢 Quản lý Nhà cung cấp (Suppliers)
- **Performance ratings**: Quality, Delivery, Price, Overall
- **Business information**: Payment terms, credit limits, contracts
- **Certifications**: VietGAP, HACCP, ISO, GMP
- **Volume tracking** và order history

### 👥 Quản lý Nhân sự (Users)
- **Skills matrix** với performance ratings
- **Project assignments** và contribution tracking
- **Training records** và development plans
- **Access control** và permissions management

### 📋 Quản lý Công việc (Tasks)
- **Project dependencies** mapping
- **Progress tracking** 0-100% với visual indicators
- **Priority levels**: High, Medium, Low với color coding
- **Time tracking**: Estimated vs Actual hours
- **Categories**: Recipe Development, Sourcing, QC, Testing

### ⚙️ Quản lý Thiết bị (Equipment)
- **Maintenance scheduling** với due dates
- **Performance monitoring** và utilization tracking
- **Cost analysis**: Purchase cost, depreciation, maintenance
- **Compliance tracking**: Calibration, certifications
- **4-tab modal**: Cơ bản, Thông số, Bảo trì, Chi phí

### 💰 Quản lý Chi phí (Costs)
- **Budget variance analysis** với real-time comparison
- **Cost per unit** calculations
- **Approval workflow** multi-level
- **Department allocation** và cost center tracking
- **Visual indicators** cho budget performance

## 🛠 Công nghệ sử dụng

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Charts**: Recharts cho data visualization
- **Icons**: Lucide React
- **Database**: Excel integration với mock data (300+ records)
- **Architecture**: Component-based với modern React patterns

## 📊 Dữ liệu mẫu

Hệ thống đi kèm với database Excel hoàn chỉnh bao gồm:

- **6 dự án R&D** với business cases thực tế
- **8 công thức** với technical specifications
- **12 test records** với protocols và results
- **17 ingredients** với nutritional data
- **6 suppliers** với performance metrics
- **8 team members** với skills matrix
- **10 tasks** với dependencies
- **10 equipment items** với maintenance schedules
- **12 cost entries** với variance analysis

## 🚀 Cài đặt và Chạy

### Yêu cầu hệ thống
- Node.js 18+
- npm hoặc pnpm

### Cài đặt
```bash
# Clone repository
git clone https://github.com/anhvu0705/GCF-RnD.git
cd GCF-RnD

# Cài đặt dependencies
npm install
# hoặc
pnpm install

# Chạy development server
npm run dev
# hoặc
pnpm run dev

# Build cho production
npm run build
# hoặc
pnpm run build
```

### Truy cập
- Development: http://localhost:5173
- Production: Build files trong thư mục `dist/`

## 📁 Cấu trúc Project

```
GCF-RnD/
├── src/
│   ├── App.jsx              # Main application component
│   └── App.css              # Styling và themes
├── public/
│   ├── index.html           # HTML template
│   └── gc_food_logo.png     # GC Food logo
├── database/
│   └── RD_Database_Complete_Rich.xlsx  # Sample database
├── docs/                    # Documentation
├── screenshots/             # App screenshots
├── package.json             # Dependencies
└── README.md               # This file
```

## 🎯 Tính năng nổi bật

### Professional UI/UX
- **GC Food branding** với logo và theme colors chính thức
- **Responsive design** tương thích mobile/desktop
- **Color-coded system** cho status và categories
- **Interactive elements** với smooth animations
- **Professional layout** với sidebar navigation

### Business Logic
- **Realistic data relationships** giữa các modules
- **Financial calculations** accurate (variance, ROI, costs)
- **Workflow management** với approval processes
- **Quality control** với testing protocols
- **Supply chain management** integrated

### Technical Excellence
- **Full CRUD operations** trên tất cả 10 modules
- **Search & Filter** real-time trên mọi module
- **Form validation** và error handling
- **State management** với React hooks
- **Component reusability** và maintainability

## 📈 Roadmap

### Phase 1 (Completed)
- ✅ Core modules implementation
- ✅ CRUD operations
- ✅ UI/UX design
- ✅ Data visualization

### Phase 2 (Future)
- 🔄 File upload capabilities
- 🔄 Advanced analytics dashboard
- 🔄 Export to PDF/Excel
- 🔄 Email notifications
- 🔄 API integration

### Phase 3 (Future)
- 🔄 Multi-user authentication
- 🔄 Real-time collaboration
- 🔄 Mobile app
- 🔄 Advanced reporting

## 🤝 Đóng góp

Dự án này được phát triển cho GC Food Company. Mọi đóng góp và feedback đều được hoan nghênh.

## 📄 License

Copyright © 2025 GC Food Company. All rights reserved.

## 📞 Liên hệ

- **Company**: GC Food Vietnam
- **Website**: https://gcfood.com.vn
- **Email**: info@gcfood.com.vn

---

**🎉 GC Food R&D Management System - Nâng tầm nghiên cứu và phát triển sản phẩm!**

