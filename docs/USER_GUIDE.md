# Hướng dẫn Sử dụng GC Food R&D Management System

## Giới thiệu Tổng quan

GC Food R&D Management System là hệ thống quản lý toàn diện cho nghiên cứu và phát triển sản phẩm thực phẩm. Hệ thống bao gồm 10 modules chính giúp quản lý từ ý tưởng đến sản phẩm hoàn chỉnh.

## Giao diện Chính

### Navigation Sidebar
Sidebar bên trái chứa menu điều hướng với các modules:
- **Dashboard**: Tổng quan hệ thống
- **Dự án**: Quản lý projects R&D
- **Công thức**: Quản lý recipes và formulations
- **Thử nghiệm**: Quản lý testing và validation
- **Nguyên liệu**: Quản lý ingredients
- **Nhà cung cấp**: Quản lý suppliers
- **Nhân sự**: Quản lý team members
- **Công việc**: Quản lý tasks và workflows
- **Thiết bị**: Quản lý equipment
- **Chi phí**: Quản lý costs và budgets

### Top Header
Header chứa logo GC Food và thông tin phiên bản hệ thống.

## Module Dashboard

Dashboard cung cấp tổng quan về toàn bộ hoạt động R&D:

### Summary Cards
Hiển thị metrics quan trọng:
- **Tổng số dự án**: Số lượng projects đang active
- **Công thức**: Số recipes đã phát triển
- **Thử nghiệm**: Số tests đã thực hiện
- **Ngân sách**: Tổng budget allocation

### Interactive Charts
- **Project Status Chart**: Pie chart hiển thị phân bố trạng thái projects
- **Budget Analysis Chart**: Bar chart so sánh budget theo projects
- **Recent Tests**: List các thử nghiệm gần đây với scores

## Module Quản lý Dự án

### Xem Danh sách Dự án
Hiển thị grid view các dự án với thông tin:
- Tên dự án và mô tả
- Progress bar với % hoàn thành
- Budget và actual spending
- Team lead và timeline
- ROI target và customer segment

### Tạo Dự án Mới
1. Click nút **"Tạo Dự án Mới"**
2. Modal mở với 4 tabs:

**Tab 1 - Thông tin Cơ bản:**
- Tên dự án (bắt buộc)
- Trưởng nhóm (bắt buộc)
- Trạng thái: Ý tưởng, Lên kế hoạch, Nghiên cứu, Đang phát triển, Thử nghiệm, Hoàn thành
- Độ ưu tiên: Cao, Trung bình, Thấp
- Mô tả và mục tiêu dự án

**Tab 2 - Kinh doanh:**
- Ngân sách dự án
- Chi tiêu thực tế
- ROI target
- Thị trường mục tiêu
- Phân khúc khách hàng

**Tab 3 - Thị trường:**
- Market size analysis
- Competitor analysis
- Pricing strategy
- Distribution channels
- Marketing approach

**Tab 4 - Kỹ thuật:**
- Technical requirements
- Quality standards
- Regulatory compliance
- Production considerations
- Risk assessment

### Chỉnh sửa Dự án
1. Click icon **Edit** (bút chì) trên project card
2. Modal mở với data pre-filled
3. Chỉnh sửa thông tin cần thiết
4. Click **"Lưu"** để cập nhật

### Xóa Dự án
1. Click icon **Delete** (thùng rác) trên project card
2. Confirm deletion trong dialog
3. Dự án sẽ được xóa khỏi hệ thống

### Search và Filter
- **Search box**: Tìm kiếm theo tên dự án
- **Status filter**: Lọc theo trạng thái dự án
- **Real-time filtering**: Kết quả hiển thị ngay khi typing

## Module Quản lý Công thức

### Xem Danh sách Công thức
Hiển thị recipes với technical specifications:
- Recipe ID và version
- Nutrition facts (calories, protein, carbs, fat)
- Technical specs (pH, Brix, texture, color)
- Cost per unit và shelf life
- Status và project association

### Tạo/Chỉnh sửa Công thức
Modal với 4 tabs chuyên nghiệp:

**Tab 1 - Thông tin Cơ bản:**
- Tên công thức và Recipe ID
- Version control
- Trạng thái development
- Project liên kết

**Tab 2 - Dinh dưỡng:**
- Calories per serving
- Protein content (g)
- Carbohydrates (g)
- Fat content (g)

**Tab 3 - Kỹ thuật:**
- pH target range
- Brix measurement
- Texture description
- Color specifications

**Tab 4 - Quy trình:**
- Processing steps
- Equipment requirements
- Time và temperature
- Quality control points

## Module Quản lý Thử nghiệm

### Tạo Thử nghiệm Mới
Modal với 3 tabs chuyên môn:

**Tab 1 - Thông tin Cơ bản:**
- Tên thử nghiệm và Test ID
- Loại test: Sensory, Stability, Analytical, Microbiological
- Recipe ID liên kết
- Người thực hiện và ngày test

**Tab 2 - Protocol:**
- Sample size và conditions
- Testing protocol (ISO, ASTM standards)
- Methodology description
- Equipment used
- Environmental conditions

**Tab 3 - Kết quả:**
- Score rating (0-5 scale)
- Detailed results description
- Recommendations for improvement
- Notes và observations

### Xem Kết quả Tests
Hiển thị comprehensive test data:
- Test scores với star ratings
- Protocol references
- Detailed results và recommendations
- Equipment và methodology used

## Module Quản lý Nguyên liệu

### Thông tin Nguyên liệu
- Ingredient profiles với nutritional data
- Stock levels với minimum alerts
- Certifications: Halal, Kosher, Organic, No Allergen
- Supplier relationships
- Cost tracking per unit

### Quản lý Stock
- Current stock levels
- Minimum stock thresholds
- Reorder points và quantities
- Expiry date tracking
- Usage history

## Module Quản lý Nhà cung cấp

### Supplier Profiles
- Company information và contacts
- Business terms: Payment, credit limits, contracts
- Performance ratings: Quality, Delivery, Price, Overall
- Certifications: VietGAP, HACCP, ISO, GMP
- Order history và volume tracking

### Performance Monitoring
- Star ratings cho các criteria
- Monthly volume tracking
- Delivery performance
- Quality assessments
- Cost competitiveness

## Module Quản lý Nhân sự

### Team Member Profiles
- Personal information và roles
- Skills matrix với proficiency levels
- Performance ratings
- Project assignments
- Training records và development plans

### Skills Management
- Technical skills assessment
- Soft skills evaluation
- Training needs identification
- Career development planning
- Performance review tracking

## Module Quản lý Công việc

### Task Management
- Task creation với dependencies
- Progress tracking (0-100%)
- Priority levels: High, Medium, Low
- Category assignment: Recipe Development, Sourcing, QC, Testing
- Time tracking: Estimated vs Actual hours
- Deliverables và acceptance criteria

### Workflow Management
- Task dependencies mapping
- Project milestone tracking
- Resource allocation
- Timeline management
- Status reporting

## Module Quản lý Thiết bị

### Equipment Profiles
- Equipment specifications và capabilities
- Maintenance schedules với due dates
- Performance monitoring
- Cost tracking: Purchase, depreciation, maintenance
- Compliance: Calibration, certifications
- Utilization rates

### Maintenance Management
- Scheduled maintenance calendar
- Maintenance history tracking
- Cost analysis per equipment
- Performance degradation monitoring
- Replacement planning

## Module Quản lý Chi phí

### Budget Management
- Budget allocation by projects
- Actual spending tracking
- Variance analysis với visual indicators
- Cost per unit calculations
- Department cost allocation

### Financial Analysis
- Budget vs Actual comparisons
- Variance percentage calculations
- Cost trend analysis
- ROI tracking
- Profitability assessment

## Tips Sử dụng Hiệu quả

### Best Practices
1. **Cập nhật thường xuyên**: Update progress và status regularly
2. **Sử dụng Search**: Leverage search functionality để tìm thông tin nhanh
3. **Data consistency**: Maintain consistent data entry standards
4. **Regular reviews**: Schedule periodic reviews của projects và performance
5. **Training**: Ensure team members được train properly

### Keyboard Shortcuts
- **Ctrl + F**: Quick search trong current module
- **Esc**: Đóng modal dialogs
- **Enter**: Submit forms
- **Tab**: Navigate giữa form fields

### Data Export
Để export data cho reporting:
1. Use browser print function cho visual reports
2. Copy data từ tables cho Excel analysis
3. Screenshot charts cho presentations
4. Save project summaries cho documentation

## Troubleshooting

### Common Issues
- **Modal không mở**: Refresh page và try again
- **Data không save**: Check required fields completion
- **Search không hoạt động**: Clear search box và retry
- **Charts không hiển thị**: Check browser compatibility

### Performance Tips
- **Regular cleanup**: Remove outdated projects và data
- **Browser cache**: Clear cache nếu performance slow
- **Data volume**: Monitor data volume để maintain performance
- **Updates**: Keep system updated với latest features

Hệ thống được thiết kế để hỗ trợ toàn bộ R&D workflow từ ý tưởng đến sản phẩm hoàn chỉnh. Sử dụng hiệu quả sẽ giúp tăng productivity và quality của R&D operations.

