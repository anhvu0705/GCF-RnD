import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts'
import { 
  Search, Plus, Edit, Trash2, Save, X, Home, FolderOpen, 
  FlaskConical, TestTube, Package, Users, CheckSquare, 
  Settings, DollarSign, BarChart3, Star, Phone, Mail, User,
  Calendar, Clock, AlertCircle, CheckCircle, Target, TrendingUp
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'projects':
        return <Projects />
      case 'recipes':
        return <Recipes />
      case 'tests':
        return <Tests />
      case 'ingredients':
        return <Ingredients />
      case 'suppliers':
        return <Suppliers />
      case 'users':
        return <UsersManagement />
      case 'tasks':
        return <Tasks />
      case 'equipment':
        return <EquipmentManagement />
      case 'costs':
        return <CostsManagement />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <img 
              src="/gc_food_logo.png" 
              alt="GC Food Logo" 
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-800">R&D System</h1>
              <p className="text-sm text-gray-500">GC Food Innovation</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            <SidebarItem 
              icon={Home} 
              label="Dashboard" 
              active={activeTab === 'dashboard'}
              onClick={() => setActiveTab('dashboard')}
              color="blue"
            />
            <SidebarItem 
              icon={FolderOpen} 
              label="Dự án" 
              active={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              color="orange"
            />
            <SidebarItem 
              icon={FlaskConical} 
              label="Công thức" 
              active={activeTab === 'recipes'}
              onClick={() => setActiveTab('recipes')}
              color="purple"
            />
            <SidebarItem 
              icon={TestTube} 
              label="Thử nghiệm" 
              active={activeTab === 'tests'}
              onClick={() => setActiveTab('tests')}
              color="green"
            />
            <SidebarItem 
              icon={Package} 
              label="Nguyên liệu" 
              active={activeTab === 'ingredients'}
              onClick={() => setActiveTab('ingredients')}
              color="pink"
            />
            <SidebarItem 
              icon={Users} 
              label="Nhà cung cấp" 
              active={activeTab === 'suppliers'}
              onClick={() => setActiveTab('suppliers')}
              color="indigo"
            />
            <SidebarItem 
              icon={User} 
              label="Nhân sự" 
              active={activeTab === 'users'}
              onClick={() => setActiveTab('users')}
              color="cyan"
            />
            <SidebarItem 
              icon={CheckSquare} 
              label="Công việc" 
              active={activeTab === 'tasks'}
              onClick={() => setActiveTab('tasks')}
              color="red"
            />
            <SidebarItem 
              icon={Settings} 
              label="Thiết bị" 
              active={activeTab === 'equipment'}
              onClick={() => setActiveTab('equipment')}
              color="gray"
            />
            <SidebarItem 
              icon={DollarSign} 
              label="Chi phí" 
              active={activeTab === 'costs'}
              onClick={() => setActiveTab('costs')}
              color="yellow"
            />
            <SidebarItem 
              icon={BarChart3} 
              label="Phân tích" 
              active={activeTab === 'analytics'}
              onClick={() => setActiveTab('analytics')}
              color="emerald"
            />
          </div>
        </nav>

        {/* User Profile */}
        <div className="absolute bottom-0 w-64 p-4 border-t bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
              A
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-gray-500">R&D Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

function SidebarItem({ icon: Icon, label, active, onClick, color }) {
  const colorClasses = {
    blue: 'gc-sidebar-blue',
    orange: 'gc-sidebar-orange', 
    purple: 'gc-sidebar-purple',
    green: 'gc-sidebar-green',
    pink: 'gc-sidebar-pink',
    indigo: 'gc-sidebar-indigo',
    cyan: 'gc-sidebar-cyan',
    red: 'gc-sidebar-red',
    gray: 'gc-sidebar-gray',
    yellow: 'gc-sidebar-yellow',
    emerald: 'gc-sidebar-emerald'
  }

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
        active 
          ? `gc-sidebar-active ${colorClasses[color]}` 
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
      {active && <div className="ml-auto w-2 h-2 bg-current rounded-full"></div>}
    </button>
  )
}

function Dashboard() {
  const projectStatusData = [
    { name: 'Đang phát triển', value: 33, color: '#10B981' },
    { name: 'Thử nghiệm', value: 17, color: '#F59E0B' },
    { name: 'Ý tưởng', value: 17, color: '#3B82F6' },
    { name: 'Nghiên cứu', value: 17, color: '#8B5CF6' },
    { name: 'Lên kế hoạch', value: 17, color: '#EF4444' }
  ]

  const budgetData = [
    { name: 'Thạch Xoài Premium', budget: 120 },
    { name: 'Collagen Plus', budget: 80 },
    { name: 'Effervescent Drink', budget: 200 },
    { name: 'Sugar-Free Diabetic', budget: 90 },
    { name: 'Tropical Mix', budget: 60 },
    { name: 'Protein Shake', budget: 100 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="mr-2 h-4 w-4" />
            Xuất báo cáo
          </Button>
          <Button size="sm" className="gc-button-primary">
            <Plus className="mr-2 h-4 w-4" />
            Tạo dự án mới
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="gc-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng Dự án</CardTitle>
            <FolderOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">4 đang thực hiện</p>
          </CardContent>
        </Card>

        <Card className="gc-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Công thức</CardTitle>
            <FlaskConical className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Công thức đã phát triển</p>
          </CardContent>
        </Card>

        <Card className="gc-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Thử nghiệm</CardTitle>
            <TestTube className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 đang chờ kết quả</p>
          </CardContent>
        </Card>

        <Card className="gc-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ngân sách</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">650M</div>
            <p className="text-xs text-muted-foreground">Đã sử dụng: 119M VND</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="gc-card">
          <CardHeader>
            <CardTitle>Trạng thái Dự án</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="gc-card">
          <CardHeader>
            <CardTitle>Ngân sách theo Dự án</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  fontSize={12}
                />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}M VND`, 'Ngân sách']} />
                <Bar dataKey="budget" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tests */}
      <Card className="gc-card">
        <CardHeader>
          <CardTitle>Thử nghiệm Gần đây</CardTitle>
          <p className="text-sm text-muted-foreground">5 thử nghiệm mới nhất</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Cảm quan', recipe: 'REC-001-V1', status: 'Hoàn thành', score: 4.2 },
              { name: 'Shelf-life', recipe: 'REC-001-V1', status: 'Hoàn thành', score: 4.0 },
              { name: 'Cảm quan', recipe: 'REC-002-V1', status: 'Đang thực hiện', score: 4.5 }
            ].map((test, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <TestTube className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-medium">{test.name}</p>
                    <p className="text-sm text-gray-500">Recipe: {test.recipe}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={test.status === 'Hoàn thành' ? 'gc-status-completed' : 'gc-status-active'}>
                    {test.status}
                  </Badge>
                  <div className="text-right">
                    <p className="font-semibold">Score: {test.score}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      // Mock data với tất cả 6 dự án
      const mockProjects = [
        {
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Description: 'Phát triển sản phẩm thạch dừa cao cấp với hương vị xoài tự nhiên, nhắm đến phân khúc premium',
          Status: 'Đang phát triển',
          Priority: 'Cao',
          Start_Date: '2024-01-15',
          End_Date: '2025-06-30',
          Budget: 120000000,
          Spent_Budget: 45000000,
          Progress: 65,
          Team_Lead: 'Nguyễn Văn An',
          Market_Size: 500000000000,
          Target_ROI: 35,
          Customer_Segment: 'Premium, Trẻ em 6-15 tuổi',
          Objective: 'Tạo ra sản phẩm thạch dừa cao cấp với hương vị xoài tự nhiên',
          Core_Idea: 'Kết hợp thạch dừa truyền thống với hương vị xoài Cát Chu'
        },
        {
          Project_ID: 'PRJ-002', 
          Project_Name: 'Thạch nha đam Collagen Plus',
          Description: 'Sản phẩm thạch nha đam bổ sung collagen cho sức khỏe làn da và chống lão hóa',
          Status: 'Thử nghiệm',
          Priority: 'Cao',
          Start_Date: '2024-02-01',
          End_Date: '2025-04-30',
          Budget: 80000000,
          Spent_Budget: 32000000,
          Progress: 75,
          Team_Lead: 'Trần Thị Bình',
          Market_Size: 800000000000,
          Target_ROI: 45,
          Customer_Segment: 'Phụ nữ 25-45 tuổi',
          Objective: 'Phát triển sản phẩm thạch nha đam có tác dụng làm đẹp da',
          Core_Idea: 'Kết hợp nha đam tự nhiên với collagen marine'
        },
        {
          Project_ID: 'PRJ-003',
          Project_Name: 'Đồ uống Collagen + Vitamin C Effervescent',
          Description: 'Đồ uống sủi bọt bổ sung collagen và vitamin C cho sức khỏe và làm đẹp',
          Status: 'Nghiên cứu',
          Priority: 'Cao',
          Start_Date: '2024-03-01',
          End_Date: '2025-08-30',
          Budget: 200000000,
          Spent_Budget: 25000000,
          Progress: 30,
          Team_Lead: 'Lê Minh Cường',
          Market_Size: 1200000000000,
          Target_ROI: 60,
          Customer_Segment: 'Phụ nữ 20-40 tuổi, health-conscious',
          Objective: 'Tạo ra đồ uống effervescent với collagen và vitamin C',
          Core_Idea: 'Công nghệ sủi bọt kết hợp collagen peptide và vitamin C'
        },
        {
          Project_ID: 'PRJ-004',
          Project_Name: 'Thạch dừa Sugar-Free cho Diabetic',
          Description: 'Sản phẩm thạch dừa không đường dành cho người tiểu đường và ăn kiêng',
          Status: 'Ý tưởng',
          Priority: 'Trung bình',
          Start_Date: '2024-04-01',
          End_Date: '2025-03-30',
          Budget: 90000000,
          Spent_Budget: 8000000,
          Progress: 15,
          Team_Lead: 'Phạm Thị Dung',
          Market_Size: 300000000000,
          Target_ROI: 25,
          Customer_Segment: 'Người tiểu đường, người ăn kiêng',
          Objective: 'Phát triển thạch dừa an toàn cho người tiểu đường',
          Core_Idea: 'Sử dụng chất tạo ngọt tự nhiên thay thế đường'
        },
        {
          Project_ID: 'PRJ-005',
          Project_Name: 'Thạch trái cây nhiệt đới Mix',
          Description: 'Sản phẩm thạch kết hợp nhiều loại trái cây nhiệt đới Việt Nam',
          Status: 'Lên kế hoạch',
          Priority: 'Thấp',
          Start_Date: '2024-05-01',
          End_Date: '2025-02-28',
          Budget: 60000000,
          Spent_Budget: 5000000,
          Progress: 10,
          Team_Lead: 'Hoàng Văn Em',
          Market_Size: 400000000000,
          Target_ROI: 30,
          Customer_Segment: 'Trẻ em, gia đình',
          Objective: 'Tạo ra sản phẩm thạch đa hương vị trái cây nhiệt đới',
          Core_Idea: 'Kết hợp xoài, thanh long, chôm chôm trong một sản phẩm'
        },
        {
          Project_ID: 'PRJ-006',
          Project_Name: 'Đồ uống Protein Shake cho Gym',
          Description: 'Đồ uống bổ sung protein dành cho người tập gym và thể thao',
          Status: 'Đang phát triển',
          Priority: 'Cao',
          Start_Date: '2024-06-01',
          End_Date: '2025-05-30',
          Budget: 100000000,
          Spent_Budget: 18000000,
          Progress: 40,
          Team_Lead: 'Nguyễn Văn An',
          Market_Size: 600000000000,
          Target_ROI: 50,
          Customer_Segment: 'Nam giới 18-35 tuổi, người tập gym',
          Objective: 'Phát triển đồ uống protein cho người tập thể thao',
          Core_Idea: 'Whey protein kết hợp với hương vị trái cây tự nhiên'
        }
      ]
      
      setProjects(mockProjects)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching projects:', error)
      setLoading(false)
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.Project_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.Description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.Team_Lead.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || project.Status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateProject = (projectData) => {
    const newProject = {
      ...projectData,
      Project_ID: `PRJ-${String(projects.length + 1).padStart(3, '0')}`,
      Start_Date: new Date().toISOString().split('T')[0],
      Spent_Budget: 0,
      Progress: 0
    }
    setProjects([...projects, newProject])
    setShowCreateModal(false)
  }

  const handleUpdateProject = (projectId, projectData) => {
    setProjects(projects.map(p => 
      p.Project_ID === projectId ? { ...p, ...projectData } : p
    ))
    setEditingProject(null)
  }

  const handleDeleteProject = (projectId) => {
    if (confirm('Bạn có chắc chắn muốn xóa dự án này?')) {
      setProjects(projects.filter(p => p.Project_ID !== projectId))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm dự án..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="Ý tưởng">Ý tưởng</SelectItem>
              <SelectItem value="Lên kế hoạch">Lên kế hoạch</SelectItem>
              <SelectItem value="Nghiên cứu">Nghiên cứu</SelectItem>
              <SelectItem value="Đang phát triển">Đang phát triển</SelectItem>
              <SelectItem value="Thử nghiệm">Thử nghiệm</SelectItem>
              <SelectItem value="Hoàn thành">Hoàn thành</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tạo Dự án Mới
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.Project_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{project.Project_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{project.Description}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingProject(project)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteProject(project.Project_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className={`gc-status-badge ${
                  project.Status === 'Hoàn thành' ? 'gc-status-completed' :
                  project.Status === 'Đang phát triển' ? 'gc-status-active' :
                  project.Status === 'Thử nghiệm' ? 'gc-status-pending' :
                  project.Status === 'Nghiên cứu' ? 'gc-status-research' :
                  project.Status === 'Lên kế hoạch' ? 'gc-status-planning' :
                  'gc-status-idea'
                }`}>
                  {project.Status}
                </Badge>
                <Badge className={`gc-priority-badge ${
                  project.Priority === 'Cao' ? 'gc-priority-high' :
                  project.Priority === 'Trung bình' ? 'gc-priority-medium' :
                  'gc-priority-low'
                }`}>
                  {project.Priority}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Tiến độ</span>
                  <span>{project.Progress}%</span>
                </div>
                <Progress value={project.Progress} className="gc-progress" />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Ngân sách</span>
                  <span>{(project.Budget / 1000000).toFixed(0)}M VND</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Đã sử dụng</span>
                  <span className="text-orange-600">{(project.Spent_Budget / 1000000).toFixed(0)}M VND</span>
                </div>
                <Progress 
                  value={(project.Spent_Budget / project.Budget) * 100} 
                  className="gc-progress-budget" 
                />
              </div>

              {/* ROI & Market */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Target ROI:</span>
                  <p className="font-semibold text-green-600">{project.Target_ROI}%</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Thị trường:</span>
                  <p className="font-semibold">{(project.Market_Size / 1000000000000).toFixed(1)}T VND</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Bắt đầu:</span>
                  <p>{new Date(project.Start_Date).toLocaleDateString('vi-VN')}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Kết thúc:</span>
                  <p>{new Date(project.End_Date).toLocaleDateString('vi-VN')}</p>
                </div>
              </div>

              {/* Customer Segment */}
              <div className="text-sm">
                <span className="text-muted-foreground">Khách hàng mục tiêu:</span>
                <p className="line-clamp-2">{project.Customer_Segment}</p>
              </div>

              {/* Team Lead */}
              <div className="flex items-center space-x-2 pt-2 border-t">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium">{project.Team_Lead}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Project Modal */}
      <ProjectModal
        isOpen={showCreateModal || editingProject !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingProject(null)
        }}
        onSave={editingProject ? 
          (data) => handleUpdateProject(editingProject.Project_ID, data) :
          handleCreateProject
        }
        project={editingProject}
        title={editingProject ? 'Chỉnh sửa Dự án' : 'Tạo Dự án Mới'}
      />
    </div>
  )
}

// Project Modal Component
function ProjectModal({ isOpen, onClose, onSave, project, title }) {
  const [formData, setFormData] = useState({
    Project_Name: '',
    Description: '',
    Status: 'Ý tưởng',
    Priority: 'Trung bình',
    End_Date: '',
    Budget: 0,
    Team_Lead: '',
    Market_Size: 0,
    Target_ROI: 0,
    Customer_Segment: '',
    Objective: '',
    Core_Idea: ''
  })

  useEffect(() => {
    if (project) {
      setFormData(project)
    } else {
      setFormData({
        Project_Name: '',
        Description: '',
        Status: 'Ý tưởng',
        Priority: 'Trung bình',
        End_Date: '',
        Budget: 0,
        Team_Lead: '',
        Market_Size: 0,
        Target_ROI: 0,
        Customer_Segment: '',
        Objective: '',
        Core_Idea: ''
      })
    }
  }, [project])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Thông tin cơ bản</TabsTrigger>
                <TabsTrigger value="business">Kinh doanh</TabsTrigger>
                <TabsTrigger value="market">Thị trường</TabsTrigger>
                <TabsTrigger value="technical">Kỹ thuật</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="project_name">Tên dự án *</Label>
                    <Input
                      id="project_name"
                      value={formData.Project_Name}
                      onChange={(e) => setFormData({...formData, Project_Name: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="team_lead">Trưởng nhóm *</Label>
                    <Input
                      id="team_lead"
                      value={formData.Team_Lead}
                      onChange={(e) => setFormData({...formData, Team_Lead: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="status">Trạng thái</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ý tưởng">Ý tưởng</SelectItem>
                        <SelectItem value="Lên kế hoạch">Lên kế hoạch</SelectItem>
                        <SelectItem value="Nghiên cứu">Nghiên cứu</SelectItem>
                        <SelectItem value="Đang phát triển">Đang phát triển</SelectItem>
                        <SelectItem value="Thử nghiệm">Thử nghiệm</SelectItem>
                        <SelectItem value="Hoàn thành">Hoàn thành</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="priority">Độ ưu tiên</Label>
                    <Select value={formData.Priority} onValueChange={(value) => setFormData({...formData, Priority: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cao">Cao</SelectItem>
                        <SelectItem value="Trung bình">Trung bình</SelectItem>
                        <SelectItem value="Thấp">Thấp</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="description">Mô tả dự án</Label>
                    <Textarea
                      id="description"
                      value={formData.Description}
                      onChange={(e) => setFormData({...formData, Description: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="objective">Mục tiêu dự án</Label>
                    <Textarea
                      id="objective"
                      value={formData.Objective}
                      onChange={(e) => setFormData({...formData, Objective: e.target.value})}
                      className="gc-form-input"
                      rows={2}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="core_idea">Ý tưởng chủ đạo</Label>
                    <Textarea
                      id="core_idea"
                      value={formData.Core_Idea}
                      onChange={(e) => setFormData({...formData, Core_Idea: e.target.value})}
                      className="gc-form-input"
                      rows={2}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="business" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="budget">Ngân sách (VND)</Label>
                    <Input
                      id="budget"
                      type="number"
                      value={formData.Budget}
                      onChange={(e) => setFormData({...formData, Budget: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="target_roi">Target ROI (%)</Label>
                    <Input
                      id="target_roi"
                      type="number"
                      value={formData.Target_ROI}
                      onChange={(e) => setFormData({...formData, Target_ROI: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="end_date">Ngày kết thúc dự kiến</Label>
                    <Input
                      id="end_date"
                      type="date"
                      value={formData.End_Date}
                      onChange={(e) => setFormData({...formData, End_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="market_size">Quy mô thị trường (VND)</Label>
                    <Input
                      id="market_size"
                      type="number"
                      value={formData.Market_Size}
                      onChange={(e) => setFormData({...formData, Market_Size: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="market" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="customer_segment">Phân khúc khách hàng</Label>
                    <Textarea
                      id="customer_segment"
                      value={formData.Customer_Segment}
                      onChange={(e) => setFormData({...formData, Customer_Segment: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                      placeholder="VD: Phụ nữ 25-45 tuổi, thu nhập trung bình khá, quan tâm đến sức khỏe"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="technical" className="space-y-4">
                <div className="text-center py-8">
                  <p className="text-gray-500">Thông tin kỹ thuật sẽ được bổ sung trong phiên bản tiếp theo</p>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Recipes Component với CRUD đầy đủ
function Recipes() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState(null)

  useEffect(() => {
    fetchRecipes()
  }, [])

  const fetchRecipes = async () => {
    try {
      const mockRecipes = [
        {
          Recipe_ID: 'REC-001-V1',
          Recipe_Name: 'Thạch dừa vị Xoài Premium',
          Project_ID: 'PRJ-001',
          Version: 'V1',
          Status: 'Đang phát triển',
          Created_Date: '2024-01-20',
          Last_Modified: '2024-01-25',
          Created_By: 'Trần Thị Bình',
          Serving_Size: 150,
          Calories_Per_Serving: 85,
          Protein_Per_Serving: 2.1,
          Carbs_Per_Serving: 18.5,
          Fat_Per_Serving: 0.8,
          pH_Target: 4.2,
          Brix_Target: 12.5,
          Texture_Description: 'Mềm, dai nhẹ, không bị vỡ',
          Color_Target: 'Vàng cam tự nhiên',
          Production_Cost_Per_Unit: 3500,
          Shelf_Life_Days: 30,
          Storage_Conditions: 'Bảo quản lạnh 2-8°C'
        },
        {
          Recipe_ID: 'REC-002-V1',
          Recipe_Name: 'Thạch nha đam Collagen Plus',
          Project_ID: 'PRJ-002',
          Version: 'V1',
          Status: 'Thử nghiệm',
          Created_Date: '2024-02-05',
          Last_Modified: '2024-02-10',
          Created_By: 'Trần Thị Bình',
          Serving_Size: 120,
          Calories_Per_Serving: 65,
          Protein_Per_Serving: 5.2,
          Carbs_Per_Serving: 12.3,
          Fat_Per_Serving: 0.3,
          pH_Target: 4.5,
          Brix_Target: 10.0,
          Texture_Description: 'Mềm mịn, tan trong miệng',
          Color_Target: 'Trong suốt có ánh xanh nhẹ',
          Production_Cost_Per_Unit: 4200,
          Shelf_Life_Days: 21,
          Storage_Conditions: 'Bảo quản lạnh 2-8°C'
        }
      ]
      
      setRecipes(mockRecipes)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching recipes:', error)
      setLoading(false)
    }
  }

  const handleDeleteRecipe = (recipeId) => {
    if (confirm('Bạn có chắc chắn muốn xóa công thức này?')) {
      setRecipes(recipes.filter(r => r.Recipe_ID !== recipeId))
    }
  }

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.Recipe_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.Recipe_ID.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || recipe.Status === filterStatus
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm công thức..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="Đang phát triển">Đang phát triển</SelectItem>
              <SelectItem value="Thử nghiệm">Thử nghiệm</SelectItem>
              <SelectItem value="Hoàn thành">Hoàn thành</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tạo Công thức Mới
        </Button>
      </div>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card key={recipe.Recipe_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-1">{recipe.Recipe_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{recipe.Recipe_ID} - {recipe.Version}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingRecipe(recipe)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteRecipe(recipe.Recipe_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <Badge className={`gc-status-badge w-fit ${
                recipe.Status === 'Hoàn thành' ? 'gc-status-completed' :
                recipe.Status === 'Thử nghiệm' ? 'gc-status-pending' :
                'gc-status-active'
              }`}>
                {recipe.Status}
              </Badge>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Nutrition Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Calories:</span>
                  <p className="font-semibold">{recipe.Calories_Per_Serving} kcal</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Protein:</span>
                  <p className="font-semibold">{recipe.Protein_Per_Serving}g</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Carbs:</span>
                  <p className="font-semibold">{recipe.Carbs_Per_Serving}g</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Fat:</span>
                  <p className="font-semibold">{recipe.Fat_Per_Serving}g</p>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">pH:</span>
                  <p className="font-semibold">{recipe.pH_Target}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Brix:</span>
                  <p className="font-semibold">{recipe.Brix_Target}°</p>
                </div>
              </div>

              {/* Cost & Shelf Life */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Chi phí:</span>
                  <p className="font-semibold text-orange-600">{recipe.Production_Cost_Per_Unit.toLocaleString()} VND</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Hạn sử dụng:</span>
                  <p className="font-semibold">{recipe.Shelf_Life_Days} ngày</p>
                </div>
              </div>

              {/* Texture & Color */}
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Texture:</span>
                  <p className="line-clamp-1">{recipe.Texture_Description}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Màu sắc:</span>
                  <p className="line-clamp-1">{recipe.Color_Target}</p>
                </div>
              </div>

              <div className="pt-2 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tạo bởi:</span>
                  <span>{recipe.Created_By}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recipe Modal */}
      <RecipeModal
        isOpen={showCreateModal || editingRecipe !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingRecipe(null)
        }}
        recipe={editingRecipe}
        title={editingRecipe ? 'Chỉnh sửa Công thức' : 'Tạo Công thức Mới'}
      />
    </div>
  )
}

// Recipe Modal Component
function RecipeModal({ isOpen, onClose, recipe, title }) {
  const [activeTab, setActiveTab] = useState('basic')
  const [formData, setFormData] = useState({
    Recipe_Name: '',
    Recipe_ID: '',
    Version: 'V1',
    Status: 'Đang phát triển',
    Project_ID: '',
    Calories_Per_Serving: '',
    Protein_Per_Serving: '',
    Carbs_Per_Serving: '',
    Fat_Per_Serving: '',
    pH_Target: '',
    Brix_Target: '',
    Texture_Description: '',
    Color_Description: '',
    Production_Steps: '',
    Equipment_Required: '',
    Processing_Time: '',
    Processing_Temperature: ''
  })

  useEffect(() => {
    if (recipe) {
      setFormData({
        Recipe_Name: recipe.Recipe_Name || '',
        Recipe_ID: recipe.Recipe_ID || '',
        Version: recipe.Version || 'V1',
        Status: recipe.Status || 'Đang phát triển',
        Project_ID: recipe.Project_ID || '',
        Calories_Per_Serving: recipe.Calories_Per_Serving || '',
        Protein_Per_Serving: recipe.Protein_Per_Serving || '',
        Carbs_Per_Serving: recipe.Carbs_Per_Serving || '',
        Fat_Per_Serving: recipe.Fat_Per_Serving || '',
        pH_Target: recipe.pH_Target || '',
        Brix_Target: recipe.Brix_Target || '',
        Texture_Description: recipe.Texture_Description || '',
        Color_Description: recipe.Color_Description || '',
        Production_Steps: recipe.Production_Steps || '',
        Equipment_Required: recipe.Equipment_Required || '',
        Processing_Time: recipe.Processing_Time || '',
        Processing_Temperature: recipe.Processing_Temperature || ''
      })
    }
  }, [recipe])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving recipe:', formData)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('basic')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'basic' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Thông tin cơ bản
            </button>
            <button
              onClick={() => setActiveTab('nutrition')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'nutrition' 
                  ? 'bg-white text-orange-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Dinh dưỡng
            </button>
            <button
              onClick={() => setActiveTab('technical')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'technical' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Kỹ thuật
            </button>
            <button
              onClick={() => setActiveTab('process')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'process' 
                  ? 'bg-white text-green-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Quy trình
            </button>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'basic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tên công thức *</label>
                  <Input
                    value={formData.Recipe_Name}
                    onChange={(e) => handleInputChange('Recipe_Name', e.target.value)}
                    placeholder="Nhập tên công thức"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Recipe ID *</label>
                  <Input
                    value={formData.Recipe_ID}
                    onChange={(e) => handleInputChange('Recipe_ID', e.target.value)}
                    placeholder="REC-001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Version</label>
                  <Input
                    value={formData.Version}
                    onChange={(e) => handleInputChange('Version', e.target.value)}
                    placeholder="V1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                  <Select value={formData.Status} onValueChange={(value) => handleInputChange('Status', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Đang phát triển">Đang phát triển</SelectItem>
                      <SelectItem value="Thử nghiệm">Thử nghiệm</SelectItem>
                      <SelectItem value="Hoàn thành">Hoàn thành</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project ID</label>
                  <Input
                    value={formData.Project_ID}
                    onChange={(e) => handleInputChange('Project_ID', e.target.value)}
                    placeholder="PROJ-001"
                  />
                </div>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Calories (kcal/serving)</label>
                  <Input
                    type="number"
                    value={formData.Calories_Per_Serving}
                    onChange={(e) => handleInputChange('Calories_Per_Serving', e.target.value)}
                    placeholder="85"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Protein (g/serving)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.Protein_Per_Serving}
                    onChange={(e) => handleInputChange('Protein_Per_Serving', e.target.value)}
                    placeholder="2.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Carbs (g/serving)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.Carbs_Per_Serving}
                    onChange={(e) => handleInputChange('Carbs_Per_Serving', e.target.value)}
                    placeholder="18.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fat (g/serving)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.Fat_Per_Serving}
                    onChange={(e) => handleInputChange('Fat_Per_Serving', e.target.value)}
                    placeholder="0.8"
                  />
                </div>
              </div>
            )}

            {activeTab === 'technical' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">pH Target</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.pH_Target}
                    onChange={(e) => handleInputChange('pH_Target', e.target.value)}
                    placeholder="4.2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Brix Target (°)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.Brix_Target}
                    onChange={(e) => handleInputChange('Brix_Target', e.target.value)}
                    placeholder="12.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Texture Description</label>
                  <Input
                    value={formData.Texture_Description}
                    onChange={(e) => handleInputChange('Texture_Description', e.target.value)}
                    placeholder="Mềm, dai nhẹ, không bị vỡ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Color Description</label>
                  <Input
                    value={formData.Color_Description}
                    onChange={(e) => handleInputChange('Color_Description', e.target.value)}
                    placeholder="Vàng cam tự nhiên"
                  />
                </div>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Processing Time</label>
                  <Input
                    value={formData.Processing_Time}
                    onChange={(e) => handleInputChange('Processing_Time', e.target.value)}
                    placeholder="30 phút"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Processing Temperature</label>
                  <Input
                    value={formData.Processing_Temperature}
                    onChange={(e) => handleInputChange('Processing_Temperature', e.target.value)}
                    placeholder="85°C"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Required</label>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    value={formData.Equipment_Required}
                    onChange={(e) => handleInputChange('Equipment_Required', e.target.value)}
                    placeholder="Nồi nấu công nghiệp, máy khuấy, máy đóng gói..."
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Production Steps</label>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="5"
                    value={formData.Production_Steps}
                    onChange={(e) => handleInputChange('Production_Steps', e.target.value)}
                    placeholder="1. Chuẩn bị nguyên liệu...&#10;2. Pha trộn...&#10;3. Nấu chín...&#10;4. Đóng gói..."
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
            <Button variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button onClick={handleSave} className="gc-button-primary">
              Lưu
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Tests Component với CRUD đầy đủ
function Tests() {
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingTest, setEditingTest] = useState(null)

  useEffect(() => {
    fetchTests()
  }, [])

  const fetchTests = async () => {
    try {
      const mockTests = [
        {
          Test_ID: 'TEST-001',
          Test_Name: 'Cảm quan',
          Recipe_ID: 'REC-001-V1',
          Test_Type: 'Sensory',
          Test_Date: '2025-01-25',
          Tester: 'Nguyễn Văn A',
          Status: 'Hoàn thành',
          Score: 4.2,
          Protocol: 'Sensory evaluation protocol v2.1 (ISO 8589:2007)',
          Results: 'Hương vị xoài rõ ràng, độ dai vừa phải, màu sắc hấp dẫn. Panel đánh giá tích cực về texture và taste.',
          Recommendations: 'Tăng nhẹ độ ngọt (0.2%), cải thiện texture bằng cách tăng thời gian gel hóa thêm 2 phút.',
          Equipment_Used: 'Phòng cảm quan chuẩn, đèn LED 6500K, ly nhựa trong suốt',
          Sample_Size: 50,
          Temperature: '8°C',
          Notes: 'Test được thực hiện với 20 panelist đã qua training'
        },
        {
          Test_ID: 'TEST-002',
          Test_Name: 'Shelf-life',
          Recipe_ID: 'REC-001-V1',
          Test_Type: 'Stability',
          Test_Date: '2025-02-01',
          Tester: 'Trần Thị B',
          Status: 'Hoàn thành',
          Score: 4.0,
          Protocol: 'Accelerated shelf-life protocol (ASTM F1980)',
          Results: 'Giữ được chất lượng trong 7 ngày ở 2-8°C, không thay đổi màu sắc, texture ổn định.',
          Recommendations: 'Cần kiểm tra thêm ở nhiệt độ phòng (25°C) và điều kiện stress test 35°C.',
          Equipment_Used: 'Tủ ấm Memmert, pH meter Hanna, colorimeter Konica Minolta',
          Sample_Size: 30,
          Temperature: '2-8°C, 25°C, 35°C',
          Notes: 'Monitoring các thông số pH, color, texture theo timeline'
        },
        {
          Test_ID: 'TEST-003',
          Test_Name: 'Cảm quan',
          Recipe_ID: 'REC-002-V1',
          Test_Type: 'Sensory',
          Test_Date: '2025-02-10',
          Tester: 'Lê Minh C',
          Status: 'Đang thực hiện',
          Score: 4.5,
          Protocol: 'Sensory evaluation protocol v2.1 (ISO 8589:2007)',
          Results: 'Preliminary results: Hương vị nha đam tự nhiên, collagen không gây vị lạ, texture mềm mịn.',
          Recommendations: 'Tiếp tục monitoring, có thể tăng concentration collagen lên 3000mg/serving.',
          Equipment_Used: 'Phòng cảm quan chuẩn, đèn LED 6500K',
          Sample_Size: 25,
          Temperature: '6°C',
          Notes: 'Test đang trong giai đoạn thu thập feedback từ consumer panel'
        }
      ]
      
      setTests(mockTests)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching tests:', error)
      setLoading(false)
    }
  }

  const handleDeleteTest = (testId) => {
    if (confirm('Bạn có chắc chắn muốn xóa thử nghiệm này?')) {
      setTests(tests.filter(t => t.Test_ID !== testId))
    }
  }

  const filteredTests = tests.filter(test => {
    const matchesSearch = test.Test_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.Recipe_ID.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.Tester.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || test.Test_Type === filterType
    return matchesSearch && matchesType
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm thử nghiệm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Loại test" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả loại</SelectItem>
              <SelectItem value="Sensory">Sensory</SelectItem>
              <SelectItem value="Stability">Stability</SelectItem>
              <SelectItem value="Analytical">Analytical</SelectItem>
              <SelectItem value="Microbiological">Microbiological</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          className="gc-button-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Tạo Thử nghiệm Mới
        </Button>
      </div>

      {/* Tests List */}
      <div className="space-y-4">
        {filteredTests.map((test) => (
          <Card key={test.Test_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <CardTitle className="text-lg">{test.Test_Name}</CardTitle>
                    <Badge className={`gc-type-badge ${
                      test.Test_Type === 'Sensory' ? 'bg-purple-100 text-purple-800' :
                      test.Test_Type === 'Stability' ? 'bg-blue-100 text-blue-800' :
                      test.Test_Type === 'Analytical' ? 'bg-green-100 text-green-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {test.Test_Type}
                    </Badge>
                    <Badge className={`gc-status-badge ${
                      test.Status === 'Hoàn thành' ? 'gc-status-completed' :
                      test.Status === 'Đang thực hiện' ? 'gc-status-active' :
                      'gc-status-pending'
                    }`}>
                      {test.Status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {test.Test_ID} - Recipe: {test.Recipe_ID}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{test.Score}</p>
                    <p className="text-xs text-gray-500">Score</p>
                  </div>
                  <div className="flex space-x-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setEditingTest(test)}
                      className="p-1 h-8 w-8"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteTest(test.Test_ID)}
                      className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Test Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Ngày test:</span>
                  <p className="font-medium">{new Date(test.Test_Date).toLocaleDateString('vi-VN')}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Người test:</span>
                  <p className="font-medium">{test.Tester}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Sample size:</span>
                  <p className="font-medium">{test.Sample_Size}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Nhiệt độ:</span>
                  <p className="font-medium">{test.Temperature}</p>
                </div>
              </div>

              {/* Protocol */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Protocol</h4>
                <p className="text-sm bg-gray-50 p-2 rounded">{test.Protocol}</p>
              </div>

              {/* Results */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Kết quả</h4>
                <p className="text-sm">{test.Results}</p>
              </div>

              {/* Recommendations */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Khuyến nghị</h4>
                <p className="text-sm text-orange-700 bg-orange-50 p-2 rounded">{test.Recommendations}</p>
              </div>

              {/* Equipment */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Thiết bị sử dụng</h4>
                <p className="text-sm text-gray-600">{test.Equipment_Used}</p>
              </div>

              {test.Notes && (
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Ghi chú</h4>
                  <p className="text-sm text-blue-700 bg-blue-50 p-2 rounded">{test.Notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* TestModal */}
      <TestModal 
        isOpen={showCreateModal || !!editingTest}
        onClose={() => {
          setShowCreateModal(false)
          setEditingTest(null)
        }}
        test={editingTest}
      />
    </div>
  )
}

// TestModal Component
const TestModal = ({ isOpen, onClose, test = null }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [testData, setTestData] = useState({
    name: test?.Test_Name || '',
    testId: test?.Test_ID || '',
    type: test?.Test_Type || 'Sensory',
    recipeId: test?.Recipe_ID || '',
    tester: test?.Tester || '',
    date: test?.Test_Date || '',
    sampleSize: test?.Sample_Size || '',
    temperature: test?.Temperature || '',
    protocol: test?.Protocol || '',
    methodology: test?.methodology || '',
    equipment: test?.Equipment_Used || '',
    conditions: test?.conditions || '',
    results: test?.Results || '',
    score: test?.Score || '',
    recommendations: test?.Recommendations || '',
    notes: test?.Notes || ''
  });

  useEffect(() => {
    if (test) {
      setTestData({
        name: test.Test_Name || '',
        testId: test.Test_ID || '',
        type: test.Test_Type || 'Sensory',
        recipeId: test.Recipe_ID || '',
        tester: test.Tester || '',
        date: test.Test_Date || '',
        sampleSize: test.Sample_Size || '',
        temperature: test.Temperature || '',
        protocol: test.Protocol || '',
        methodology: test.methodology || '',
        equipment: test.Equipment_Used || '',
        conditions: test.conditions || '',
        results: test.Results || '',
        score: test.Score || '',
        recommendations: test.Recommendations || '',
        notes: test.Notes || ''
      });
    }
  }, [test]);

  const handleSave = () => {
    console.log('Saving test:', testData);
    onClose();
  };

  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {test ? 'Chỉnh sửa Thử nghiệm' : 'Tạo Thử nghiệm Mới'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b mb-6">
          <button
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-2 font-medium ${activeTab === 'basic' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`}
          >
            Thông tin cơ bản
          </button>
          <button
            onClick={() => setActiveTab('protocol')}
            className={`px-4 py-2 font-medium ${activeTab === 'protocol' ? 'border-b-2 border-purple-500 text-purple-600' : 'text-gray-600'}`}
          >
            Protocol
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`px-4 py-2 font-medium ${activeTab === 'results' ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-600'}`}
          >
            Kết quả
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'basic' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên thử nghiệm *</label>
              <input
                type="text"
                value={testData.name}
                onChange={(e) => setTestData({...testData, name: e.target.value})}
                placeholder="Nhập tên thử nghiệm"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Test ID *</label>
              <input
                type="text"
                value={testData.testId}
                onChange={(e) => setTestData({...testData, testId: e.target.value})}
                placeholder="TEST-001"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Loại thử nghiệm</label>
              <select
                value={testData.type}
                onChange={(e) => setTestData({...testData, type: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              >
                <option value="Sensory">Sensory</option>
                <option value="Stability">Stability</option>
                <option value="Analytical">Analytical</option>
                <option value="Microbiological">Microbiological</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipe ID</label>
              <input
                type="text"
                value={testData.recipeId}
                onChange={(e) => setTestData({...testData, recipeId: e.target.value})}
                placeholder="REC-001-V1"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Người thử nghiệm</label>
              <input
                type="text"
                value={testData.tester}
                onChange={(e) => setTestData({...testData, tester: e.target.value})}
                placeholder="Nguyễn Văn A"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ngày thử nghiệm</label>
              <input
                type="date"
                value={testData.date}
                onChange={(e) => setTestData({...testData, date: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {activeTab === 'protocol' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sample Size</label>
                <input
                  type="number"
                  value={testData.sampleSize}
                  onChange={(e) => setTestData({...testData, sampleSize: e.target.value})}
                  placeholder="50"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nhiệt độ</label>
                <input
                  type="text"
                  value={testData.temperature}
                  onChange={(e) => setTestData({...testData, temperature: e.target.value})}
                  placeholder="8°C"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Protocol</label>
              <input
                type="text"
                value={testData.protocol}
                onChange={(e) => setTestData({...testData, protocol: e.target.value})}
                placeholder="Sensory evaluation protocol v2.1 (ISO 8589:2007)"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Methodology</label>
              <textarea
                value={testData.methodology}
                onChange={(e) => setTestData({...testData, methodology: e.target.value})}
                placeholder="Mô tả phương pháp thử nghiệm chi tiết..."
                rows={3}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Equipment</label>
              <input
                type="text"
                value={testData.equipment}
                onChange={(e) => setTestData({...testData, equipment: e.target.value})}
                placeholder="Phòng cảm quan chuẩn, đèn LED 6500K"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Score</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={testData.score}
                  onChange={(e) => setTestData({...testData, score: e.target.value})}
                  placeholder="4.2"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kết quả</label>
              <textarea
                value={testData.results}
                onChange={(e) => setTestData({...testData, results: e.target.value})}
                placeholder="Mô tả kết quả thử nghiệm chi tiết..."
                rows={3}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Khuyến nghị</label>
              <textarea
                value={testData.recommendations}
                onChange={(e) => setTestData({...testData, recommendations: e.target.value})}
                placeholder="Khuyến nghị cải tiến..."
                rows={2}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
              <textarea
                value={testData.notes}
                onChange={(e) => setTestData({...testData, notes: e.target.value})}
                placeholder="Ghi chú thêm..."
                rows={2}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        )}
        
        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

// Ingredients Component với CRUD đầy đủ  
function Ingredients() {
  const [ingredients, setIngredients] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    fetchIngredients()
  }, [])

  const fetchIngredients = async () => {
    try {
      const mockIngredients = [
        {
          Ingredient_ID: 'ING-001',
          Ingredient_Name: 'Nước dừa tươi',
          Category: 'Nguyên liệu chính',
          Supplier_ID: 'SUP-001',
          Unit: 'Lít',
          Current_Stock: 500,
          Min_Stock: 100,
          Unit_Cost: 15000,
          Calories_Per_100g: 19,
          Protein_Per_100g: 0.7,
          Carbs_Per_100g: 3.7,
          Fat_Per_100g: 0.2,
          pH: 5.2,
          Solubility: 'Hoàn toàn tan',
          Storage_Temperature: '2-8°C',
          Shelf_Life_Days: 7,
          Certifications: 'Organic, No Preservatives',
          Allergen_Info: 'Không chứa allergen',
          Status: 'Đang sử dụng'
        },
        {
          Ingredient_ID: 'ING-002',
          Ingredient_Name: 'Agar-agar',
          Category: 'Chất tạo gel',
          Supplier_ID: 'SUP-002',
          Unit: 'Kg',
          Current_Stock: 25,
          Min_Stock: 5,
          Unit_Cost: 180000,
          Calories_Per_100g: 26,
          Protein_Per_100g: 0.5,
          Carbs_Per_100g: 6.8,
          Fat_Per_100g: 0.0,
          pH: 7.0,
          Solubility: 'Tan ở 85-90°C',
          Storage_Temperature: 'Nhiệt độ phòng',
          Shelf_Life_Days: 730,
          Certifications: 'Halal, Kosher, Vegan',
          Allergen_Info: 'Không chứa allergen',
          Status: 'Đang sử dụng'
        },
        {
          Ingredient_ID: 'ING-003',
          Ingredient_Name: 'Hương xoài tự nhiên',
          Category: 'Hương liệu',
          Supplier_ID: 'SUP-003',
          Unit: 'Kg',
          Current_Stock: 8,
          Min_Stock: 2,
          Unit_Cost: 850000,
          Calories_Per_100g: 0,
          Protein_Per_100g: 0.0,
          Carbs_Per_100g: 0.0,
          Fat_Per_100g: 0.0,
          pH: 6.5,
          Solubility: 'Tan trong dầu và nước',
          Storage_Temperature: '15-25°C',
          Shelf_Life_Days: 365,
          Certifications: 'Natural, FEMA GRAS',
          Allergen_Info: 'Không chứa allergen',
          Status: 'Đang sử dụng'
        },
        {
          Ingredient_ID: 'ING-004',
          Ingredient_Name: 'Collagen Marine',
          Category: 'Functional ingredient',
          Supplier_ID: 'SUP-004',
          Unit: 'Kg',
          Current_Stock: 12,
          Min_Stock: 3,
          Unit_Cost: 1200000,
          Calories_Per_100g: 335,
          Protein_Per_100g: 84.0,
          Carbs_Per_100g: 0.0,
          Fat_Per_100g: 0.5,
          pH: 6.8,
          Solubility: 'Tan hoàn toàn trong nước lạnh',
          Storage_Temperature: '15-25°C, khô ráo',
          Shelf_Life_Days: 540,
          Certifications: 'Marine Stewardship Council, Halal',
          Allergen_Info: 'Chứa fish',
          Status: 'Đang sử dụng'
        }
      ]
      
      setIngredients(mockIngredients)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching ingredients:', error)
      setLoading(false)
    }
  }

  const filteredIngredients = ingredients.filter(ingredient => {
    const matchesSearch = ingredient.Ingredient_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ingredient.Ingredient_ID.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || ingredient.Category === filterCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm nguyên liệu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Danh mục" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả danh mục</SelectItem>
              <SelectItem value="Nguyên liệu chính">Nguyên liệu chính</SelectItem>
              <SelectItem value="Chất tạo gel">Chất tạo gel</SelectItem>
              <SelectItem value="Hương liệu">Hương liệu</SelectItem>
              <SelectItem value="Functional ingredient">Functional ingredient</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button className="gc-button-primary">
          <Plus className="mr-2 h-4 w-4" />
          Thêm Nguyên liệu Mới
        </Button>
      </div>

      {/* Ingredients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredIngredients.map((ingredient) => (
          <Card key={ingredient.Ingredient_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-1">{ingredient.Ingredient_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{ingredient.Ingredient_ID}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button variant="ghost" size="sm" className="p-1 h-8 w-8">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className="gc-category-badge bg-blue-100 text-blue-800">
                  {ingredient.Category}
                </Badge>
                <Badge className={`gc-stock-badge ${
                  ingredient.Current_Stock <= ingredient.Min_Stock ? 'bg-red-100 text-red-800' :
                  ingredient.Current_Stock <= ingredient.Min_Stock * 2 ? 'bg-orange-100 text-orange-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  Stock: {ingredient.Current_Stock} {ingredient.Unit}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Stock & Cost */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Tồn kho:</span>
                  <p className="font-semibold">{ingredient.Current_Stock} {ingredient.Unit}</p>
                  <p className="text-xs text-gray-500">Min: {ingredient.Min_Stock} {ingredient.Unit}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Đơn giá:</span>
                  <p className="font-semibold text-orange-600">{ingredient.Unit_Cost.toLocaleString()} VND</p>
                </div>
              </div>

              {/* Nutrition per 100g */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Dinh dưỡng (per 100g)</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex justify-between">
                    <span>Calories:</span>
                    <span>{ingredient.Calories_Per_100g} kcal</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Protein:</span>
                    <span>{ingredient.Protein_Per_100g}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbs:</span>
                    <span>{ingredient.Carbs_Per_100g}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fat:</span>
                    <span>{ingredient.Fat_Per_100g}g</span>
                  </div>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">pH:</span>
                  <p className="font-medium">{ingredient.pH}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Hạn sử dụng:</span>
                  <p className="font-medium">{ingredient.Shelf_Life_Days} ngày</p>
                </div>
              </div>

              {/* Storage */}
              <div className="text-sm">
                <span className="text-muted-foreground">Bảo quản:</span>
                <p className="line-clamp-1">{ingredient.Storage_Temperature}</p>
              </div>

              {/* Solubility */}
              <div className="text-sm">
                <span className="text-muted-foreground">Độ tan:</span>
                <p className="line-clamp-1">{ingredient.Solubility}</p>
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Chứng nhận</h4>
                <div className="flex flex-wrap gap-1">
                  {ingredient.Certifications.split(', ').map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Allergen Info */}
              <div className="text-sm">
                <span className="text-muted-foreground">Allergen:</span>
                <Badge className={`ml-2 text-xs ${
                  ingredient.Allergen_Info === 'Không chứa allergen' ? 
                  'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {ingredient.Allergen_Info}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Suppliers Component với CRUD đầy đủ
function Suppliers() {
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState(null)

  useEffect(() => {
    fetchSuppliers()
  }, [])

  const fetchSuppliers = async () => {
    try {
      const mockSuppliers = [
        {
          Supplier_ID: 'SUP-001',
          Supplier_Name: 'Công ty TNHH Dừa Bến Tre',
          Contact_Person: 'Nguyễn Văn Dừa',
          Email: 'sales@duabentre.com.vn',
          Phone: '0275.3811.234',
          Address: '123 Đường Dừa, TP. Bến Tre, Bến Tre',
          Website: 'www.duabentre.com.vn',
          Tax_Code: '1234567890',
          Business_Type: 'Sản xuất',
          Main_Products: 'Nước dừa tươi, Dừa sáp, Cơm dừa',
          Certifications: 'VietGAP, HACCP, ISO 22000',
          Quality_Rating: 4.8,
          Delivery_Rating: 4.5,
          Price_Rating: 4.2,
          Overall_Rating: 4.5,
          Payment_Terms: 'Net 30',
          Credit_Limit: 500000000,
          Contract_Start: '2023-01-15',
          Contract_End: '2025-01-14',
          Status: 'Đang hợp tác',
          Monthly_Volume: 2000,
          Last_Order_Date: '2025-01-15',
          Total_Orders: 156,
          Notes: 'Nhà cung cấp uy tín, chất lượng ổn định, giao hàng đúng hẹn'
        },
        {
          Supplier_ID: 'SUP-002',
          Supplier_Name: 'Kanten Corporation Vietnam',
          Contact_Person: 'Tanaka Hiroshi',
          Email: 'vietnam@kanten.co.jp',
          Phone: '028.3825.1234',
          Address: '456 Nguyễn Văn Cừ, Q.5, TP.HCM',
          Website: 'www.kanten.co.jp',
          Tax_Code: '0987654321',
          Business_Type: 'Nhập khẩu phân phối',
          Main_Products: 'Agar-agar, Carrageenan, Gellan Gum',
          Certifications: 'ISO 9001, ISO 22000, Halal, Kosher',
          Quality_Rating: 4.9,
          Delivery_Rating: 4.8,
          Price_Rating: 3.8,
          Overall_Rating: 4.5,
          Payment_Terms: 'Net 45',
          Credit_Limit: 800000000,
          Contract_Start: '2022-06-01',
          Contract_End: '2025-05-31',
          Status: 'Đang hợp tác',
          Monthly_Volume: 500,
          Last_Order_Date: '2025-01-10',
          Total_Orders: 89,
          Notes: 'Chất lượng cao, giá cả hợp lý, hỗ trợ kỹ thuật tốt'
        },
        {
          Supplier_ID: 'SUP-003',
          Supplier_Name: 'Flavors & Fragrances Vietnam',
          Contact_Person: 'Lê Thị Hương',
          Email: 'huong.le@ffvietnam.com',
          Phone: '028.3456.7890',
          Address: '789 Lê Văn Việt, Q.9, TP.HCM',
          Website: 'www.ffvietnam.com',
          Tax_Code: '1122334455',
          Business_Type: 'Sản xuất',
          Main_Products: 'Hương liệu tự nhiên, Hương liệu tổng hợp, Essential oils',
          Certifications: 'FEMA GRAS, ISO 9001, Natural',
          Quality_Rating: 4.6,
          Delivery_Rating: 4.3,
          Price_Rating: 4.0,
          Overall_Rating: 4.3,
          Payment_Terms: 'Net 30',
          Credit_Limit: 300000000,
          Contract_Start: '2023-03-01',
          Contract_End: '2024-12-31',
          Status: 'Đang hợp tác',
          Monthly_Volume: 100,
          Last_Order_Date: '2025-01-08',
          Total_Orders: 67,
          Notes: 'Đa dạng sản phẩm, tư vấn công thức tốt'
        },
        {
          Supplier_ID: 'SUP-004',
          Supplier_Name: 'Marine Collagen Solutions',
          Contact_Person: 'Dr. Sarah Johnson',
          Email: 'sarah@marinecollagen.com',
          Phone: '+1.555.123.4567',
          Address: 'California, USA (Đại diện VN: Q.1, TP.HCM)',
          Website: 'www.marinecollagen.com',
          Tax_Code: '5566778899',
          Business_Type: 'Nhập khẩu',
          Main_Products: 'Marine Collagen Peptides, Hydrolyzed Collagen, Fish Gelatin',
          Certifications: 'Marine Stewardship Council, Halal, FDA',
          Quality_Rating: 4.9,
          Delivery_Rating: 4.0,
          Price_Rating: 3.5,
          Overall_Rating: 4.1,
          Payment_Terms: 'LC at sight',
          Credit_Limit: 1000000000,
          Contract_Start: '2023-08-01',
          Contract_End: '2025-07-31',
          Status: 'Đang hợp tác',
          Monthly_Volume: 200,
          Last_Order_Date: '2024-12-20',
          Total_Orders: 24,
          Notes: 'Chất lượng premium, giá cao, thời gian giao hàng dài'
        },
        {
          Supplier_ID: 'SUP-005',
          Supplier_Name: 'Đường Biên Hòa',
          Contact_Person: 'Trần Văn Ngọt',
          Email: 'ngot.tran@duongbienhoa.vn',
          Phone: '0251.3567.890',
          Address: '321 Quốc lộ 1A, Biên Hòa, Đồng Nai',
          Website: 'www.duongbienhoa.vn',
          Tax_Code: '9988776655',
          Business_Type: 'Sản xuất',
          Main_Products: 'Đường tinh luyện, Đường thô, Syrup',
          Certifications: 'ISO 22000, HACCP, BRC',
          Quality_Rating: 4.4,
          Delivery_Rating: 4.7,
          Price_Rating: 4.6,
          Overall_Rating: 4.6,
          Payment_Terms: 'Net 15',
          Credit_Limit: 200000000,
          Contract_Start: '2022-01-01',
          Contract_End: '2024-12-31',
          Status: 'Cần gia hạn',
          Monthly_Volume: 1000,
          Last_Order_Date: '2024-12-15',
          Total_Orders: 234,
          Notes: 'Nhà cung cấp lâu năm, giá cạnh tranh, cần gia hạn hợp đồng'
        },
        {
          Supplier_ID: 'SUP-006',
          Supplier_Name: 'Vitamin World Asia',
          Contact_Person: 'Kim Min-jun',
          Email: 'minjun@vitaminworld.kr',
          Phone: '+82.2.1234.5678',
          Address: 'Seoul, Korea (Văn phòng đại diện: Q.3, TP.HCM)',
          Website: 'www.vitaminworld.kr',
          Tax_Code: '4433221100',
          Business_Type: 'Nhập khẩu',
          Main_Products: 'Vitamin C, Vitamin E, B-Complex, Minerals',
          Certifications: 'GMP, ISO 22000, Kosher, Halal',
          Quality_Rating: 4.7,
          Delivery_Rating: 4.2,
          Price_Rating: 3.9,
          Overall_Rating: 4.3,
          Payment_Terms: 'TT in advance',
          Credit_Limit: 600000000,
          Contract_Start: '2023-05-01',
          Contract_End: '2025-04-30',
          Status: 'Đang hợp tác',
          Monthly_Volume: 50,
          Last_Order_Date: '2024-12-30',
          Total_Orders: 45,
          Notes: 'Chất lượng cao, documentation đầy đủ, hỗ trợ R&D tốt'
        }
      ]
      
      setSuppliers(mockSuppliers)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching suppliers:', error)
      setLoading(false)
    }
  }

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.Supplier_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.Contact_Person.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.Main_Products.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || supplier.Status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateSupplier = (supplierData) => {
    const newSupplier = {
      ...supplierData,
      Supplier_ID: `SUP-${String(suppliers.length + 1).padStart(3, '0')}`,
      Overall_Rating: 4.0,
      Total_Orders: 0,
      Last_Order_Date: new Date().toISOString().split('T')[0]
    }
    setSuppliers([...suppliers, newSupplier])
    setShowCreateModal(false)
  }

  const handleUpdateSupplier = (supplierId, supplierData) => {
    setSuppliers(suppliers.map(s => 
      s.Supplier_ID === supplierId ? { ...s, ...supplierData } : s
    ))
    setEditingSupplier(null)
  }

  const handleDeleteSupplier = (supplierId) => {
    if (confirm('Bạn có chắc chắn muốn xóa nhà cung cấp này?')) {
      setSuppliers(suppliers.filter(s => s.Supplier_ID !== supplierId))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm nhà cung cấp..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="Đang hợp tác">Đang hợp tác</SelectItem>
              <SelectItem value="Cần gia hạn">Cần gia hạn</SelectItem>
              <SelectItem value="Tạm dừng">Tạm dừng</SelectItem>
              <SelectItem value="Ngừng hợp tác">Ngừng hợp tác</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm Nhà cung cấp Mới
        </Button>
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.Supplier_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-1">{supplier.Supplier_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{supplier.Supplier_ID}</p>
                  <p className="text-sm text-gray-600 mt-1">{supplier.Main_Products}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingSupplier(supplier)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteSupplier(supplier.Supplier_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className={`gc-status-badge ${
                  supplier.Status === 'Đang hợp tác' ? 'gc-status-completed' :
                  supplier.Status === 'Cần gia hạn' ? 'gc-status-pending' :
                  supplier.Status === 'Tạm dừng' ? 'gc-status-active' :
                  'gc-status-idea'
                }`}>
                  {supplier.Status}
                </Badge>
                <Badge className="gc-type-badge bg-blue-100 text-blue-800">
                  {supplier.Business_Type}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="text-sm space-y-1">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{supplier.Contact_Person}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="truncate text-sm">{supplier.Email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{supplier.Phone}</span>
                  </div>
                </div>
              </div>

              {/* Performance Ratings */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Performance Ratings</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex justify-between">
                    <span>Quality:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span>{supplier.Quality_Rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span>{supplier.Delivery_Rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>Price:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span>{supplier.Price_Rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>Overall:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="font-semibold">{supplier.Overall_Rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Payment:</span>
                  <p className="font-medium">{supplier.Payment_Terms}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Credit Limit:</span>
                  <p className="font-medium">{(supplier.Credit_Limit / 1000000).toFixed(0)}M VND</p>
                </div>
              </div>

              {/* Volume & Orders */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Monthly Volume:</span>
                  <p className="font-semibold text-blue-600">{supplier.Monthly_Volume.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Total Orders:</span>
                  <p className="font-semibold text-green-600">{supplier.Total_Orders}</p>
                </div>
              </div>

              {/* Contract Period */}
              <div className="text-sm">
                <span className="text-muted-foreground">Contract:</span>
                <p className="line-clamp-1">
                  {new Date(supplier.Contract_Start).toLocaleDateString('vi-VN')} - {new Date(supplier.Contract_End).toLocaleDateString('vi-VN')}
                </p>
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Certifications</h4>
                <div className="flex flex-wrap gap-1">
                  {supplier.Certifications.split(', ').map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              {supplier.Notes && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="text-blue-700 bg-blue-50 p-2 rounded text-xs mt-1">{supplier.Notes}</p>
                </div>
              )}

              <div className="pt-2 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Order:</span>
                  <span>{new Date(supplier.Last_Order_Date).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Supplier Modal */}
      <SupplierModal
        isOpen={showCreateModal || editingSupplier !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingSupplier(null)
        }}
        onSave={editingSupplier ? 
          (data) => handleUpdateSupplier(editingSupplier.Supplier_ID, data) :
          handleCreateSupplier
        }
        supplier={editingSupplier}
        title={editingSupplier ? 'Chỉnh sửa Nhà cung cấp' : 'Thêm Nhà cung cấp Mới'}
      />
    </div>
  )
}

// Supplier Modal Component
function SupplierModal({ isOpen, onClose, onSave, supplier, title }) {
  const [formData, setFormData] = useState({
    Supplier_Name: '',
    Contact_Person: '',
    Email: '',
    Phone: '',
    Address: '',
    Website: '',
    Tax_Code: '',
    Business_Type: 'Sản xuất',
    Main_Products: '',
    Certifications: '',
    Payment_Terms: 'Net 30',
    Credit_Limit: 0,
    Contract_Start: '',
    Contract_End: '',
    Status: 'Đang hợp tác',
    Monthly_Volume: 0,
    Notes: ''
  })

  useEffect(() => {
    if (supplier) {
      setFormData(supplier)
    } else {
      setFormData({
        Supplier_Name: '',
        Contact_Person: '',
        Email: '',
        Phone: '',
        Address: '',
        Website: '',
        Tax_Code: '',
        Business_Type: 'Sản xuất',
        Main_Products: '',
        Certifications: '',
        Payment_Terms: 'Net 30',
        Credit_Limit: 0,
        Contract_Start: '',
        Contract_End: '',
        Status: 'Đang hợp tác',
        Monthly_Volume: 0,
        Notes: ''
      })
    }
  }, [supplier])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Thông tin cơ bản</TabsTrigger>
                <TabsTrigger value="business">Kinh doanh</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="supplier_name">Tên nhà cung cấp *</Label>
                    <Input
                      id="supplier_name"
                      value={formData.Supplier_Name}
                      onChange={(e) => setFormData({...formData, Supplier_Name: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="contact_person">Người liên hệ *</Label>
                    <Input
                      id="contact_person"
                      value={formData.Contact_Person}
                      onChange={(e) => setFormData({...formData, Contact_Person: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.Email}
                      onChange={(e) => setFormData({...formData, Email: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      value={formData.Phone}
                      onChange={(e) => setFormData({...formData, Phone: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="address">Địa chỉ</Label>
                    <Input
                      id="address"
                      value={formData.Address}
                      onChange={(e) => setFormData({...formData, Address: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={formData.Website}
                      onChange={(e) => setFormData({...formData, Website: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tax_code">Mã số thuế</Label>
                    <Input
                      id="tax_code"
                      value={formData.Tax_Code}
                      onChange={(e) => setFormData({...formData, Tax_Code: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="business_type">Loại hình kinh doanh</Label>
                    <Select value={formData.Business_Type} onValueChange={(value) => setFormData({...formData, Business_Type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sản xuất">Sản xuất</SelectItem>
                        <SelectItem value="Nhập khẩu phân phối">Nhập khẩu phân phối</SelectItem>
                        <SelectItem value="Nhập khẩu">Nhập khẩu</SelectItem>
                        <SelectItem value="Thương mại">Thương mại</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="status">Trạng thái</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Đang hợp tác">Đang hợp tác</SelectItem>
                        <SelectItem value="Cần gia hạn">Cần gia hạn</SelectItem>
                        <SelectItem value="Tạm dừng">Tạm dừng</SelectItem>
                        <SelectItem value="Ngừng hợp tác">Ngừng hợp tác</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="main_products">Sản phẩm chính</Label>
                    <Textarea
                      id="main_products"
                      value={formData.Main_Products}
                      onChange={(e) => setFormData({...formData, Main_Products: e.target.value})}
                      className="gc-form-input"
                      rows={2}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="certifications">Chứng nhận (phân cách bằng dấu phẩy)</Label>
                    <Input
                      id="certifications"
                      value={formData.Certifications}
                      onChange={(e) => setFormData({...formData, Certifications: e.target.value})}
                      className="gc-form-input"
                      placeholder="VD: ISO 9001, HACCP, Halal"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="business" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="payment_terms">Điều kiện thanh toán</Label>
                    <Select value={formData.Payment_Terms} onValueChange={(value) => setFormData({...formData, Payment_Terms: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Net 15">Net 15</SelectItem>
                        <SelectItem value="Net 30">Net 30</SelectItem>
                        <SelectItem value="Net 45">Net 45</SelectItem>
                        <SelectItem value="TT in advance">TT in advance</SelectItem>
                        <SelectItem value="LC at sight">LC at sight</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="credit_limit">Hạn mức tín dụng (VND)</Label>
                    <Input
                      id="credit_limit"
                      type="number"
                      value={formData.Credit_Limit}
                      onChange={(e) => setFormData({...formData, Credit_Limit: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contract_start">Ngày bắt đầu hợp đồng</Label>
                    <Input
                      id="contract_start"
                      type="date"
                      value={formData.Contract_Start}
                      onChange={(e) => setFormData({...formData, Contract_Start: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contract_end">Ngày kết thúc hợp đồng</Label>
                    <Input
                      id="contract_end"
                      type="date"
                      value={formData.Contract_End}
                      onChange={(e) => setFormData({...formData, Contract_End: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="monthly_volume">Khối lượng hàng tháng</Label>
                    <Input
                      id="monthly_volume"
                      type="number"
                      value={formData.Monthly_Volume}
                      onChange={(e) => setFormData({...formData, Monthly_Volume: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="notes">Ghi chú</Label>
                    <Textarea
                      id="notes"
                      value={formData.Notes}
                      onChange={(e) => setFormData({...formData, Notes: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4">
                <div className="text-center py-8">
                  <p className="text-gray-500">Performance ratings sẽ được cập nhật tự động dựa trên lịch sử đơn hàng và đánh giá</p>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Users Component với CRUD đầy đủ
function UsersManagement() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const mockUsers = [
        {
          User_ID: 'USR-001',
          Full_Name: 'Nguyễn Văn An',
          Email: 'an.nguyen@gcfood.com.vn',
          Phone: '0901.234.567',
          Department: 'R&D',
          Position: 'R&D Manager',
          Level: 'Manager',
          Join_Date: '2020-03-15',
          Status: 'Active',
          Skills: 'Food Technology, Project Management, Quality Control, Team Leadership',
          Certifications: 'Food Safety Manager, PMP, HACCP',
          Education: 'Thạc sĩ Công nghệ Thực phẩm - ĐH Bách Khoa TP.HCM',
          Experience_Years: 8,
          Performance_Rating: 4.8,
          Projects_Assigned: ['PRJ-001', 'PRJ-003', 'PRJ-005'],
          Current_Projects: 3,
          Completed_Projects: 12,
          Training_Hours: 120,
          Last_Training: '2024-12-15',
          Salary_Grade: 'M3',
          Reports_To: 'CEO',
          Direct_Reports: 5,
          Access_Level: 'Full Access',
          Notes: 'Nhân viên xuất sắc, có khả năng lãnh đạo tốt, am hiểu sâu về công nghệ thực phẩm'
        },
        {
          User_ID: 'USR-002',
          Full_Name: 'Trần Thị Bình',
          Email: 'binh.tran@gcfood.com.vn',
          Phone: '0902.345.678',
          Department: 'R&D',
          Position: 'Senior Food Technologist',
          Level: 'Senior',
          Join_Date: '2021-06-01',
          Status: 'Active',
          Skills: 'Recipe Development, Sensory Analysis, Nutrition Analysis, Laboratory Testing',
          Certifications: 'Food Technologist, ISO 22000 Lead Auditor',
          Education: 'Cử nhân Công nghệ Thực phẩm - ĐH Nông Lâm TP.HCM',
          Experience_Years: 5,
          Performance_Rating: 4.6,
          Projects_Assigned: ['PRJ-001', 'PRJ-002', 'PRJ-004'],
          Current_Projects: 3,
          Completed_Projects: 8,
          Training_Hours: 96,
          Last_Training: '2024-11-20',
          Salary_Grade: 'S2',
          Reports_To: 'USR-001',
          Direct_Reports: 2,
          Access_Level: 'R&D Access',
          Notes: 'Chuyên gia phát triển công thức, có kinh nghiệm tốt về phân tích cảm quan'
        },
        {
          User_ID: 'USR-003',
          Full_Name: 'Lê Văn Cường',
          Email: 'cuong.le@gcfood.com.vn',
          Phone: '0903.456.789',
          Department: 'Quality Control',
          Position: 'QC Supervisor',
          Level: 'Supervisor',
          Join_Date: '2019-09-10',
          Status: 'Active',
          Skills: 'Quality Control, Microbiological Testing, Chemical Analysis, Documentation',
          Certifications: 'HACCP, ISO 9001, Laboratory Management',
          Education: 'Cử nhân Hóa học - ĐH Khoa học Tự nhiên TP.HCM',
          Experience_Years: 6,
          Performance_Rating: 4.4,
          Projects_Assigned: ['PRJ-002', 'PRJ-003', 'PRJ-006'],
          Current_Projects: 3,
          Completed_Projects: 15,
          Training_Hours: 80,
          Last_Training: '2024-10-30',
          Salary_Grade: 'S1',
          Reports_To: 'QC Manager',
          Direct_Reports: 3,
          Access_Level: 'QC Access',
          Notes: 'Có kinh nghiệm tốt về kiểm soát chất lượng, làm việc cẩn thận và chính xác'
        },
        {
          User_ID: 'USR-004',
          Full_Name: 'Phạm Thị Dung',
          Email: 'dung.pham@gcfood.com.vn',
          Phone: '0904.567.890',
          Department: 'R&D',
          Position: 'Junior Food Technologist',
          Level: 'Junior',
          Join_Date: '2023-02-01',
          Status: 'Active',
          Skills: 'Basic Food Technology, Data Analysis, Laboratory Skills, Documentation',
          Certifications: 'Food Safety Basic',
          Education: 'Cử nhân Công nghệ Thực phẩm - ĐH Công nghiệp TP.HCM',
          Experience_Years: 2,
          Performance_Rating: 4.2,
          Projects_Assigned: ['PRJ-004', 'PRJ-006'],
          Current_Projects: 2,
          Completed_Projects: 3,
          Training_Hours: 150,
          Last_Training: '2025-01-10',
          Salary_Grade: 'J2',
          Reports_To: 'USR-002',
          Direct_Reports: 0,
          Access_Level: 'Limited Access',
          Notes: 'Nhân viên trẻ, nhiệt tình học hỏi, cần thêm kinh nghiệm thực tế'
        },
        {
          User_ID: 'USR-005',
          Full_Name: 'Hoàng Văn Em',
          Email: 'em.hoang@gcfood.com.vn',
          Phone: '0905.678.901',
          Department: 'Production',
          Position: 'Production Supervisor',
          Level: 'Supervisor',
          Join_Date: '2018-11-20',
          Status: 'Active',
          Skills: 'Production Management, Equipment Operation, Safety Management, Team Leadership',
          Certifications: 'Production Management, Safety Officer, GMP',
          Education: 'Cao đẳng Cơ khí - Trường Cao đẳng Kỹ thuật TP.HCM',
          Experience_Years: 7,
          Performance_Rating: 4.5,
          Projects_Assigned: ['PRJ-001', 'PRJ-005'],
          Current_Projects: 2,
          Completed_Projects: 10,
          Training_Hours: 60,
          Last_Training: '2024-09-15',
          Salary_Grade: 'S1',
          Reports_To: 'Production Manager',
          Direct_Reports: 8,
          Access_Level: 'Production Access',
          Notes: 'Có kinh nghiệm sản xuất tốt, am hiểu thiết bị, quản lý team hiệu quả'
        },
        {
          User_ID: 'USR-006',
          Full_Name: 'Võ Thị Phượng',
          Email: 'phuong.vo@gcfood.com.vn',
          Phone: '0906.789.012',
          Department: 'Marketing',
          Position: 'Product Marketing Specialist',
          Level: 'Specialist',
          Join_Date: '2022-04-15',
          Status: 'Active',
          Skills: 'Market Research, Product Launch, Consumer Insights, Digital Marketing',
          Certifications: 'Google Analytics, Facebook Marketing, Market Research',
          Education: 'Cử nhân Marketing - ĐH Kinh tế TP.HCM',
          Experience_Years: 4,
          Performance_Rating: 4.3,
          Projects_Assigned: ['PRJ-002', 'PRJ-003'],
          Current_Projects: 2,
          Completed_Projects: 6,
          Training_Hours: 72,
          Last_Training: '2024-12-01',
          Salary_Grade: 'S1',
          Reports_To: 'Marketing Manager',
          Direct_Reports: 1,
          Access_Level: 'Marketing Access',
          Notes: 'Hiểu biết tốt về thị trường, có khả năng phân tích consumer insights'
        },
        {
          User_ID: 'USR-007',
          Full_Name: 'Đặng Văn Giang',
          Email: 'giang.dang@gcfood.com.vn',
          Phone: '0907.890.123',
          Department: 'R&D',
          Position: 'R&D Intern',
          Level: 'Intern',
          Join_Date: '2024-09-01',
          Status: 'Active',
          Skills: 'Basic Laboratory Skills, Data Entry, Research Support',
          Certifications: 'Laboratory Safety',
          Education: 'Sinh viên năm 4 Công nghệ Thực phẩm - ĐH Bách Khoa TP.HCM',
          Experience_Years: 0.5,
          Performance_Rating: 4.0,
          Projects_Assigned: ['PRJ-006'],
          Current_Projects: 1,
          Completed_Projects: 0,
          Training_Hours: 200,
          Last_Training: '2025-01-05',
          Salary_Grade: 'I1',
          Reports_To: 'USR-004',
          Direct_Reports: 0,
          Access_Level: 'Intern Access',
          Notes: 'Sinh viên thực tập, học hỏi tích cực, cần hướng dẫn và giám sát'
        },
        {
          User_ID: 'USR-008',
          Full_Name: 'Ngô Thị Hạnh',
          Email: 'hanh.ngo@gcfood.com.vn',
          Phone: '0908.901.234',
          Department: 'Finance',
          Position: 'Financial Analyst',
          Level: 'Analyst',
          Join_Date: '2021-01-10',
          Status: 'On Leave',
          Skills: 'Financial Analysis, Budget Planning, Cost Control, Excel Advanced',
          Certifications: 'CPA, Financial Modeling',
          Education: 'Cử nhân Tài chính - ĐH Kinh tế TP.HCM',
          Experience_Years: 4,
          Performance_Rating: 4.4,
          Projects_Assigned: ['PRJ-001', 'PRJ-005'],
          Current_Projects: 0,
          Completed_Projects: 8,
          Training_Hours: 45,
          Last_Training: '2024-08-20',
          Salary_Grade: 'S1',
          Reports_To: 'Finance Manager',
          Direct_Reports: 0,
          Access_Level: 'Finance Access',
          Notes: 'Đang nghỉ thai sản, dự kiến trở lại tháng 3/2025'
        }
      ]
      
      setUsers(mockUsers)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching users:', error)
      setLoading(false)
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.Full_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.Email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.Position.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || user.Department === filterDepartment
    return matchesSearch && matchesDepartment
  })

  const handleCreateUser = (userData) => {
    const newUser = {
      ...userData,
      User_ID: `USR-${String(users.length + 1).padStart(3, '0')}`,
      Performance_Rating: 4.0,
      Current_Projects: 0,
      Completed_Projects: 0,
      Training_Hours: 0,
      Direct_Reports: 0
    }
    setUsers([...users, newUser])
    setShowCreateModal(false)
  }

  const handleUpdateUser = (userId, userData) => {
    setUsers(users.map(u => 
      u.User_ID === userId ? { ...u, ...userData } : u
    ))
    setEditingUser(null)
  }

  const handleDeleteUser = (userId) => {
    if (confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
      setUsers(users.filter(u => u.User_ID !== userId))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm nhân viên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterDepartment} onValueChange={setFilterDepartment}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Phòng ban" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả phòng ban</SelectItem>
              <SelectItem value="R&D">R&D</SelectItem>
              <SelectItem value="Quality Control">Quality Control</SelectItem>
              <SelectItem value="Production">Production</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm Nhân viên Mới
        </Button>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.User_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-1">{user.Full_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{user.User_ID}</p>
                  <p className="text-sm text-blue-600 font-medium mt-1">{user.Position}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingUser(user)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteUser(user.User_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className={`gc-status-badge ${
                  user.Status === 'Active' ? 'gc-status-completed' :
                  user.Status === 'On Leave' ? 'gc-status-pending' :
                  'gc-status-idea'
                }`}>
                  {user.Status}
                </Badge>
                <Badge className="gc-type-badge bg-purple-100 text-purple-800">
                  {user.Department}
                </Badge>
                <Badge className="gc-type-badge bg-orange-100 text-orange-800">
                  {user.Level}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="text-sm space-y-1">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="truncate text-sm">{user.Email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{user.Phone}</span>
                  </div>
                </div>
              </div>

              {/* Performance & Experience */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Performance:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="font-semibold">{user.Performance_Rating}</span>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Experience:</span>
                  <p className="font-medium">{user.Experience_Years} năm</p>
                </div>
              </div>

              {/* Projects */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Current Projects:</span>
                  <p className="font-semibold text-blue-600">{user.Current_Projects}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Completed:</span>
                  <p className="font-semibold text-green-600">{user.Completed_Projects}</p>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Core Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {user.Skills.split(', ').slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                      {skill}
                    </Badge>
                  ))}
                  {user.Skills.split(', ').length > 3 && (
                    <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600">
                      +{user.Skills.split(', ').length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Certifications</h4>
                <div className="flex flex-wrap gap-1">
                  {user.Certifications.split(', ').slice(0, 2).map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700">
                      {cert}
                    </Badge>
                  ))}
                  {user.Certifications.split(', ').length > 2 && (
                    <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600">
                      +{user.Certifications.split(', ').length - 2} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Training */}
              <div className="text-sm">
                <span className="text-muted-foreground">Training Hours:</span>
                <p className="font-medium text-purple-600">{user.Training_Hours}h</p>
              </div>

              {/* Join Date */}
              <div className="text-sm">
                <span className="text-muted-foreground">Joined:</span>
                <p>{new Date(user.Join_Date).toLocaleDateString('vi-VN')}</p>
              </div>

              {user.Notes && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="text-blue-700 bg-blue-50 p-2 rounded text-xs mt-1 line-clamp-2">{user.Notes}</p>
                </div>
              )}

              <div className="pt-2 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reports to:</span>
                  <span>{user.Reports_To}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Direct Reports:</span>
                  <span>{user.Direct_Reports}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit User Modal */}
      <UserModal
        isOpen={showCreateModal || editingUser !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingUser(null)
        }}
        onSave={editingUser ? 
          (data) => handleUpdateUser(editingUser.User_ID, data) :
          handleCreateUser
        }
        user={editingUser}
        title={editingUser ? 'Chỉnh sửa Nhân viên' : 'Thêm Nhân viên Mới'}
      />
    </div>
  )
}

// User Modal Component
function UserModal({ isOpen, onClose, onSave, user, title }) {
  const [formData, setFormData] = useState({
    Full_Name: '',
    Email: '',
    Phone: '',
    Department: 'R&D',
    Position: '',
    Level: 'Junior',
    Join_Date: '',
    Status: 'Active',
    Skills: '',
    Certifications: '',
    Education: '',
    Experience_Years: 0,
    Salary_Grade: 'J1',
    Reports_To: '',
    Access_Level: 'Limited Access',
    Notes: ''
  })

  useEffect(() => {
    if (user) {
      setFormData(user)
    } else {
      setFormData({
        Full_Name: '',
        Email: '',
        Phone: '',
        Department: 'R&D',
        Position: '',
        Level: 'Junior',
        Join_Date: '',
        Status: 'Active',
        Skills: '',
        Certifications: '',
        Education: '',
        Experience_Years: 0,
        Salary_Grade: 'J1',
        Reports_To: '',
        Access_Level: 'Limited Access',
        Notes: ''
      })
    }
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Cơ bản</TabsTrigger>
                <TabsTrigger value="work">Công việc</TabsTrigger>
                <TabsTrigger value="skills">Kỹ năng</TabsTrigger>
                <TabsTrigger value="other">Khác</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="full_name">Họ và tên *</Label>
                    <Input
                      id="full_name"
                      value={formData.Full_Name}
                      onChange={(e) => setFormData({...formData, Full_Name: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.Email}
                      onChange={(e) => setFormData({...formData, Email: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      value={formData.Phone}
                      onChange={(e) => setFormData({...formData, Phone: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="join_date">Ngày vào làm</Label>
                    <Input
                      id="join_date"
                      type="date"
                      value={formData.Join_Date}
                      onChange={(e) => setFormData({...formData, Join_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="status">Trạng thái</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="experience_years">Số năm kinh nghiệm</Label>
                    <Input
                      id="experience_years"
                      type="number"
                      value={formData.Experience_Years}
                      onChange={(e) => setFormData({...formData, Experience_Years: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="education">Học vấn</Label>
                    <Input
                      id="education"
                      value={formData.Education}
                      onChange={(e) => setFormData({...formData, Education: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="work" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="department">Phòng ban</Label>
                    <Select value={formData.Department} onValueChange={(value) => setFormData({...formData, Department: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="R&D">R&D</SelectItem>
                        <SelectItem value="Quality Control">Quality Control</SelectItem>
                        <SelectItem value="Production">Production</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="position">Chức vụ</Label>
                    <Input
                      id="position"
                      value={formData.Position}
                      onChange={(e) => setFormData({...formData, Position: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="level">Cấp bậc</Label>
                    <Select value={formData.Level} onValueChange={(value) => setFormData({...formData, Level: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Intern">Intern</SelectItem>
                        <SelectItem value="Junior">Junior</SelectItem>
                        <SelectItem value="Senior">Senior</SelectItem>
                        <SelectItem value="Specialist">Specialist</SelectItem>
                        <SelectItem value="Supervisor">Supervisor</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Director">Director</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="salary_grade">Bậc lương</Label>
                    <Select value={formData.Salary_Grade} onValueChange={(value) => setFormData({...formData, Salary_Grade: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="I1">I1 (Intern)</SelectItem>
                        <SelectItem value="J1">J1 (Junior 1)</SelectItem>
                        <SelectItem value="J2">J2 (Junior 2)</SelectItem>
                        <SelectItem value="S1">S1 (Senior 1)</SelectItem>
                        <SelectItem value="S2">S2 (Senior 2)</SelectItem>
                        <SelectItem value="M1">M1 (Manager 1)</SelectItem>
                        <SelectItem value="M2">M2 (Manager 2)</SelectItem>
                        <SelectItem value="M3">M3 (Manager 3)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="reports_to">Báo cáo cho</Label>
                    <Input
                      id="reports_to"
                      value={formData.Reports_To}
                      onChange={(e) => setFormData({...formData, Reports_To: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="access_level">Quyền truy cập</Label>
                    <Select value={formData.Access_Level} onValueChange={(value) => setFormData({...formData, Access_Level: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Intern Access">Intern Access</SelectItem>
                        <SelectItem value="Limited Access">Limited Access</SelectItem>
                        <SelectItem value="R&D Access">R&D Access</SelectItem>
                        <SelectItem value="QC Access">QC Access</SelectItem>
                        <SelectItem value="Production Access">Production Access</SelectItem>
                        <SelectItem value="Marketing Access">Marketing Access</SelectItem>
                        <SelectItem value="Finance Access">Finance Access</SelectItem>
                        <SelectItem value="Full Access">Full Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="skills" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="skills">Kỹ năng (phân cách bằng dấu phẩy)</Label>
                    <Textarea
                      id="skills"
                      value={formData.Skills}
                      onChange={(e) => setFormData({...formData, Skills: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                      placeholder="VD: Food Technology, Project Management, Quality Control"
                    />
                  </div>

                  <div>
                    <Label htmlFor="certifications">Chứng chỉ (phân cách bằng dấu phẩy)</Label>
                    <Textarea
                      id="certifications"
                      value={formData.Certifications}
                      onChange={(e) => setFormData({...formData, Certifications: e.target.value})}
                      className="gc-form-input"
                      rows={2}
                      placeholder="VD: HACCP, ISO 22000, PMP"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-4">
                <div>
                  <Label htmlFor="notes">Ghi chú</Label>
                  <Textarea
                    id="notes"
                    value={formData.Notes}
                    onChange={(e) => setFormData({...formData, Notes: e.target.value})}
                    className="gc-form-input"
                    rows={4}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Tasks Component với CRUD đầy đủ
function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const mockTasks = [
        {
          Task_ID: 'TSK-001',
          Task_Name: 'Phát triển công thức thạch xoài premium',
          Description: 'Nghiên cứu và phát triển công thức thạch dừa vị xoài cao cấp với hương vị tự nhiên và texture mềm mịn',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Assigned_To: 'USR-002',
          Assigned_Name: 'Trần Thị Bình',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'In Progress',
          Priority: 'High',
          Start_Date: '2025-01-10',
          Due_Date: '2025-02-15',
          Completion_Date: null,
          Progress: 65,
          Estimated_Hours: 120,
          Actual_Hours: 78,
          Category: 'Recipe Development',
          Dependencies: ['TSK-002', 'TSK-003'],
          Deliverables: 'Công thức hoàn chỉnh, Báo cáo thử nghiệm, Quy trình sản xuất',
          Notes: 'Đã hoàn thành phase 1 và 2, đang trong phase 3 - scale up testing',
          Last_Updated: '2025-01-18'
        },
        {
          Task_ID: 'TSK-002',
          Task_Name: 'Sourcing nguyên liệu xoài tự nhiên',
          Description: 'Tìm kiếm và đánh giá nhà cung cấp hương xoài tự nhiên chất lượng cao, đảm bảo nguồn gốc và chứng nhận',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Assigned_To: 'USR-003',
          Assigned_Name: 'Lê Văn Cường',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'Completed',
          Priority: 'High',
          Start_Date: '2025-01-05',
          Due_Date: '2025-01-20',
          Completion_Date: '2025-01-18',
          Progress: 100,
          Estimated_Hours: 40,
          Actual_Hours: 35,
          Category: 'Sourcing',
          Dependencies: [],
          Deliverables: 'Danh sách nhà cung cấp, Báo cáo đánh giá, Mẫu thử nghiệm',
          Notes: 'Đã tìm được 3 nhà cung cấp phù hợp, đã có mẫu thử nghiệm',
          Last_Updated: '2025-01-18'
        },
        {
          Task_ID: 'TSK-003',
          Task_Name: 'Thiết lập quy trình kiểm soát chất lượng',
          Description: 'Xây dựng quy trình QC cho sản phẩm thạch xoài, bao gồm các tiêu chuẩn kiểm tra và acceptance criteria',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Assigned_To: 'USR-003',
          Assigned_Name: 'Lê Văn Cường',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'In Progress',
          Priority: 'Medium',
          Start_Date: '2025-01-15',
          Due_Date: '2025-02-10',
          Completion_Date: null,
          Progress: 40,
          Estimated_Hours: 60,
          Actual_Hours: 24,
          Category: 'Quality Control',
          Dependencies: ['TSK-002'],
          Deliverables: 'SOP kiểm soát chất lượng, Checklist QC, Training materials',
          Notes: 'Đã hoàn thành draft SOP, đang review và finalize',
          Last_Updated: '2025-01-17'
        },
        {
          Task_ID: 'TSK-004',
          Task_Name: 'Nghiên cứu thị trường collagen drinks',
          Description: 'Phân tích thị trường đồ uống collagen tại Việt Nam, xu hướng tiêu dùng và competitive landscape',
          Project_ID: 'PRJ-003',
          Project_Name: 'Đồ uống Collagen + Vitamin C Effervescent',
          Assigned_To: 'USR-006',
          Assigned_Name: 'Võ Thị Phượng',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'Pending',
          Priority: 'Medium',
          Start_Date: '2025-02-01',
          Due_Date: '2025-03-01',
          Completion_Date: null,
          Progress: 0,
          Estimated_Hours: 80,
          Actual_Hours: 0,
          Category: 'Market Research',
          Dependencies: [],
          Deliverables: 'Báo cáo nghiên cứu thị trường, Consumer insights, Competitive analysis',
          Notes: 'Chờ approval budget cho market research',
          Last_Updated: '2025-01-15'
        },
        {
          Task_ID: 'TSK-005',
          Task_Name: 'Phát triển packaging design',
          Description: 'Thiết kế bao bì cho sản phẩm thạch nha đam collagen, đảm bảo tính thẩm mỹ và bảo quản sản phẩm',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Assigned_To: 'USR-006',
          Assigned_Name: 'Võ Thị Phượng',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'In Progress',
          Priority: 'Low',
          Start_Date: '2025-01-08',
          Due_Date: '2025-02-28',
          Completion_Date: null,
          Progress: 25,
          Estimated_Hours: 100,
          Actual_Hours: 25,
          Category: 'Design',
          Dependencies: ['TSK-006'],
          Deliverables: 'Design concepts, Final artwork, Packaging specifications',
          Notes: 'Đã có 3 concept designs, đang chờ feedback từ management',
          Last_Updated: '2025-01-16'
        },
        {
          Task_ID: 'TSK-006',
          Task_Name: 'Thử nghiệm shelf-life thạch nha đam',
          Description: 'Tiến hành thử nghiệm độ bền của sản phẩm thạch nha đam collagen trong điều kiện bảo quản khác nhau',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Assigned_To: 'USR-004',
          Assigned_Name: 'Phạm Thị Dung',
          Created_By: 'USR-002',
          Creator_Name: 'Trần Thị Bình',
          Status: 'In Progress',
          Priority: 'High',
          Start_Date: '2025-01-12',
          Due_Date: '2025-03-12',
          Completion_Date: null,
          Progress: 30,
          Estimated_Hours: 150,
          Actual_Hours: 45,
          Category: 'Testing',
          Dependencies: [],
          Deliverables: 'Báo cáo shelf-life study, Khuyến nghị bảo quản, Expiry date',
          Notes: 'Đã setup test conditions, samples đang trong quá trình monitoring',
          Last_Updated: '2025-01-18'
        },
        {
          Task_ID: 'TSK-007',
          Task_Name: 'Training team sản xuất',
          Description: 'Đào tạo team sản xuất về quy trình làm thạch mới và các tiêu chuẩn chất lượng',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Assigned_To: 'USR-005',
          Assigned_Name: 'Hoàng Văn Em',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'Not Started',
          Priority: 'Medium',
          Start_Date: '2025-02-20',
          Due_Date: '2025-03-05',
          Completion_Date: null,
          Progress: 0,
          Estimated_Hours: 40,
          Actual_Hours: 0,
          Category: 'Training',
          Dependencies: ['TSK-001', 'TSK-003'],
          Deliverables: 'Training materials, Training records, Competency assessment',
          Notes: 'Chờ hoàn thành công thức và QC procedures',
          Last_Updated: '2025-01-15'
        },
        {
          Task_ID: 'TSK-008',
          Task_Name: 'Pilot production run',
          Description: 'Chạy thử sản xuất batch đầu tiên của thạch xoài premium để validate quy trình và chất lượng',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Assigned_To: 'USR-005',
          Assigned_Name: 'Hoàng Văn Em',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'Not Started',
          Priority: 'High',
          Start_Date: '2025-03-01',
          Due_Date: '2025-03-15',
          Completion_Date: null,
          Progress: 0,
          Estimated_Hours: 60,
          Actual_Hours: 0,
          Category: 'Production',
          Dependencies: ['TSK-001', 'TSK-007'],
          Deliverables: 'Pilot batch samples, Production report, Quality assessment',
          Notes: 'Scheduled sau khi hoàn thành training và final recipe',
          Last_Updated: '2025-01-15'
        },
        {
          Task_ID: 'TSK-009',
          Task_Name: 'Regulatory submission',
          Description: 'Chuẩn bị và nộp hồ sơ đăng ký sản phẩm mới cho cơ quan quản lý thực phẩm',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Assigned_To: 'USR-003',
          Assigned_Name: 'Lê Văn Cường',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'Not Started',
          Priority: 'High',
          Start_Date: '2025-03-15',
          Due_Date: '2025-04-30',
          Completion_Date: null,
          Progress: 0,
          Estimated_Hours: 80,
          Actual_Hours: 0,
          Category: 'Regulatory',
          Dependencies: ['TSK-006'],
          Deliverables: 'Regulatory dossier, Product registration, Approval certificate',
          Notes: 'Chờ hoàn thành shelf-life study để có đầy đủ data',
          Last_Updated: '2025-01-15'
        },
        {
          Task_ID: 'TSK-010',
          Task_Name: 'Cost optimization analysis',
          Description: 'Phân tích và tối ưu hóa chi phí sản xuất cho tất cả sản phẩm thạch, tìm cách giảm COGS',
          Project_ID: 'PRJ-005',
          Project_Name: 'Thạch trái cây nhiệt đới Mix',
          Assigned_To: 'USR-008',
          Assigned_Name: 'Ngô Thị Hạnh',
          Created_By: 'USR-001',
          Creator_Name: 'Nguyễn Văn An',
          Status: 'On Hold',
          Priority: 'Low',
          Start_Date: '2025-01-20',
          Due_Date: '2025-04-20',
          Completion_Date: null,
          Progress: 5,
          Estimated_Hours: 120,
          Actual_Hours: 6,
          Category: 'Financial Analysis',
          Dependencies: [],
          Deliverables: 'Cost analysis report, Optimization recommendations, Implementation plan',
          Notes: 'Tạm dừng do assignee đang nghỉ thai sản',
          Last_Updated: '2025-01-18'
        }
      ]
      
      setTasks(mockTasks)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      setLoading(false)
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.Task_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.Description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.Assigned_Name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.Status === filterStatus
    const matchesPriority = filterPriority === 'all' || task.Priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleCreateTask = (taskData) => {
    const newTask = {
      ...taskData,
      Task_ID: `TSK-${String(tasks.length + 1).padStart(3, '0')}`,
      Progress: 0,
      Actual_Hours: 0,
      Last_Updated: new Date().toISOString().split('T')[0]
    }
    setTasks([...tasks, newTask])
    setShowCreateModal(false)
  }

  const handleUpdateTask = (taskId, taskData) => {
    setTasks(tasks.map(t => 
      t.Task_ID === taskId ? { ...t, ...taskData, Last_Updated: new Date().toISOString().split('T')[0] } : t
    ))
    setEditingTask(null)
  }

  const handleDeleteTask = (taskId) => {
    if (confirm('Bạn có chắc chắn muốn xóa task này?')) {
      setTasks(tasks.filter(t => t.Task_ID !== taskId))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="Not Started">Not Started</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="On Hold">On Hold</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Ưu tiên" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tạo Task Mới
        </Button>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTasks.map((task) => (
          <Card key={task.Task_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{task.Task_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{task.Task_ID}</p>
                  <p className="text-sm text-blue-600 mt-1">{task.Project_Name}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingTask(task)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTask(task.Task_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className={`gc-status-badge ${
                  task.Status === 'Completed' ? 'gc-status-completed' :
                  task.Status === 'In Progress' ? 'gc-status-active' :
                  task.Status === 'Pending' ? 'gc-status-pending' :
                  task.Status === 'On Hold' ? 'gc-status-idea' :
                  'gc-status-testing'
                }`}>
                  {task.Status}
                </Badge>
                <Badge className={`gc-priority-badge ${
                  task.Priority === 'High' ? 'bg-red-100 text-red-800' :
                  task.Priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {task.Priority}
                </Badge>
                <Badge className="gc-type-badge bg-purple-100 text-purple-800">
                  {task.Category}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Description */}
              <div className="text-sm">
                <p className="line-clamp-3 text-gray-600">{task.Description}</p>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress:</span>
                  <span className="font-semibold">{task.Progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${task.Progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Assignment */}
              <div className="flex items-center space-x-2 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-muted-foreground">Assigned to:</span>
                <span className="font-medium">{task.Assigned_Name}</span>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Start:</span>
                  <p className="font-medium">{new Date(task.Start_Date).toLocaleDateString('vi-VN')}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Due:</span>
                  <p className={`font-medium ${
                    new Date(task.Due_Date) < new Date() && task.Status !== 'Completed' 
                      ? 'text-red-600' : ''
                  }`}>
                    {new Date(task.Due_Date).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Estimated:</span>
                  <p className="font-medium text-blue-600">{task.Estimated_Hours}h</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Actual:</span>
                  <p className="font-medium text-green-600">{task.Actual_Hours}h</p>
                </div>
              </div>

              {/* Dependencies */}
              {task.Dependencies && task.Dependencies.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Dependencies</h4>
                  <div className="flex flex-wrap gap-1">
                    {task.Dependencies.map((dep, index) => (
                      <Badge key={index} variant="outline" className="text-xs bg-orange-50 text-orange-700">
                        {dep}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Deliverables */}
              <div className="text-sm">
                <span className="text-muted-foreground">Deliverables:</span>
                <p className="text-blue-700 bg-blue-50 p-2 rounded text-xs mt-1 line-clamp-2">{task.Deliverables}</p>
              </div>

              {task.Notes && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="text-gray-700 bg-gray-50 p-2 rounded text-xs mt-1 line-clamp-2">{task.Notes}</p>
                </div>
              )}

              <div className="pt-2 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span>{new Date(task.Last_Updated).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Task Modal */}
      <TaskModal
        isOpen={showCreateModal || editingTask !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingTask(null)
        }}
        onSave={editingTask ? 
          (data) => handleUpdateTask(editingTask.Task_ID, data) :
          handleCreateTask
        }
        task={editingTask}
        title={editingTask ? 'Chỉnh sửa Task' : 'Tạo Task Mới'}
      />
    </div>
  )
}

// Task Modal Component
function TaskModal({ isOpen, onClose, onSave, task, title }) {
  const [formData, setFormData] = useState({
    Task_Name: '',
    Description: '',
    Project_ID: '',
    Project_Name: '',
    Assigned_To: '',
    Assigned_Name: '',
    Status: 'Not Started',
    Priority: 'Medium',
    Start_Date: '',
    Due_Date: '',
    Estimated_Hours: 0,
    Category: 'Recipe Development',
    Dependencies: '',
    Deliverables: '',
    Notes: ''
  })

  useEffect(() => {
    if (task) {
      setFormData({
        ...task,
        Dependencies: task.Dependencies ? task.Dependencies.join(', ') : ''
      })
    } else {
      setFormData({
        Task_Name: '',
        Description: '',
        Project_ID: '',
        Project_Name: '',
        Assigned_To: '',
        Assigned_Name: '',
        Status: 'Not Started',
        Priority: 'Medium',
        Start_Date: '',
        Due_Date: '',
        Estimated_Hours: 0,
        Category: 'Recipe Development',
        Dependencies: '',
        Deliverables: '',
        Notes: ''
      })
    }
  }, [task])

  const handleSubmit = (e) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      Dependencies: formData.Dependencies ? formData.Dependencies.split(', ').map(d => d.trim()) : []
    }
    onSave(submitData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Thông tin cơ bản</TabsTrigger>
                <TabsTrigger value="schedule">Lịch trình</TabsTrigger>
                <TabsTrigger value="details">Chi tiết</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="task_name">Tên task *</Label>
                    <Input
                      id="task_name"
                      value={formData.Task_Name}
                      onChange={(e) => setFormData({...formData, Task_Name: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="description">Mô tả</Label>
                    <Textarea
                      id="description"
                      value={formData.Description}
                      onChange={(e) => setFormData({...formData, Description: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="project_id">Project ID</Label>
                    <Input
                      id="project_id"
                      value={formData.Project_ID}
                      onChange={(e) => setFormData({...formData, Project_ID: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="project_name">Project Name</Label>
                    <Input
                      id="project_name"
                      value={formData.Project_Name}
                      onChange={(e) => setFormData({...formData, Project_Name: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="assigned_to">Assigned To (ID)</Label>
                    <Input
                      id="assigned_to"
                      value={formData.Assigned_To}
                      onChange={(e) => setFormData({...formData, Assigned_To: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="assigned_name">Assigned Name</Label>
                    <Input
                      id="assigned_name"
                      value={formData.Assigned_Name}
                      onChange={(e) => setFormData({...formData, Assigned_Name: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.Category} onValueChange={(value) => setFormData({...formData, Category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Recipe Development">Recipe Development</SelectItem>
                        <SelectItem value="Sourcing">Sourcing</SelectItem>
                        <SelectItem value="Quality Control">Quality Control</SelectItem>
                        <SelectItem value="Market Research">Market Research</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Testing">Testing</SelectItem>
                        <SelectItem value="Training">Training</SelectItem>
                        <SelectItem value="Production">Production</SelectItem>
                        <SelectItem value="Regulatory">Regulatory</SelectItem>
                        <SelectItem value="Financial Analysis">Financial Analysis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.Priority} onValueChange={(value) => setFormData({...formData, Priority: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="schedule" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Not Started">Not Started</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="On Hold">On Hold</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="estimated_hours">Estimated Hours</Label>
                    <Input
                      id="estimated_hours"
                      type="number"
                      value={formData.Estimated_Hours}
                      onChange={(e) => setFormData({...formData, Estimated_Hours: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input
                      id="start_date"
                      type="date"
                      value={formData.Start_Date}
                      onChange={(e) => setFormData({...formData, Start_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="due_date">Due Date</Label>
                    <Input
                      id="due_date"
                      type="date"
                      value={formData.Due_Date}
                      onChange={(e) => setFormData({...formData, Due_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="dependencies">Dependencies (phân cách bằng dấu phẩy)</Label>
                    <Input
                      id="dependencies"
                      value={formData.Dependencies}
                      onChange={(e) => setFormData({...formData, Dependencies: e.target.value})}
                      className="gc-form-input"
                      placeholder="VD: TSK-001, TSK-002"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="deliverables">Deliverables</Label>
                    <Textarea
                      id="deliverables"
                      value={formData.Deliverables}
                      onChange={(e) => setFormData({...formData, Deliverables: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.Notes}
                      onChange={(e) => setFormData({...formData, Notes: e.target.value})}
                      className="gc-form-input"
                      rows={4}
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
// Equipment Management Component với CRUD đầy đủ
function EquipmentManagement() {
  const [equipment, setEquipment] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingEquipment, setEditingEquipment] = useState(null)

  useEffect(() => {
    fetchEquipment()
  }, [])

  const fetchEquipment = async () => {
    try {
      const mockEquipment = [
        {
          Equipment_ID: 'EQP-001',
          Equipment_Name: 'Máy trộn công nghiệp Kenwood KM-500',
          Category: 'Mixing Equipment',
          Brand: 'Kenwood',
          Model: 'KM-500',
          Serial_Number: 'KW2023001',
          Purchase_Date: '2022-03-15',
          Purchase_Cost: 85000000,
          Location: 'R&D Lab - Station 1',
          Status: 'Active',
          Condition: 'Good',
          Last_Maintenance: '2024-12-15',
          Next_Maintenance: '2025-03-15',
          Maintenance_Interval: 90,
          Usage_Hours: 1250,
          Max_Capacity: '50L',
          Power_Rating: '2.5kW',
          Specifications: 'Tốc độ: 60-300 RPM, Dung tích: 50L, Vật liệu: Stainless Steel 316L',
          Supplier: 'Kenwood Vietnam',
          Warranty_Expiry: '2025-03-14',
          Responsible_Person: 'Trần Thị Bình',
          Calibration_Due: '2025-02-20',
          Safety_Check_Due: '2025-01-30',
          Notes: 'Thiết bị chính cho mixing thạch, hoạt động ổn định, cần thay đổi belt sớm'
        },
        {
          Equipment_ID: 'EQP-002',
          Equipment_Name: 'Tủ ấm vi sinh Memmert IN110',
          Category: 'Laboratory Equipment',
          Brand: 'Memmert',
          Model: 'IN110',
          Serial_Number: 'MM2023002',
          Purchase_Date: '2023-01-20',
          Purchase_Cost: 45000000,
          Location: 'QC Lab - Micro Section',
          Status: 'Active',
          Condition: 'Excellent',
          Last_Maintenance: '2025-01-10',
          Next_Maintenance: '2025-04-10',
          Maintenance_Interval: 90,
          Usage_Hours: 8760,
          Max_Capacity: '110L',
          Power_Rating: '1.2kW',
          Specifications: 'Nhiệt độ: +5°C đến +80°C, Độ chính xác: ±0.1°C, Dung tích: 110L',
          Supplier: 'Scientific Equipment Co.',
          Warranty_Expiry: '2026-01-19',
          Responsible_Person: 'Lê Văn Cường',
          Calibration_Due: '2025-07-20',
          Safety_Check_Due: '2025-02-15',
          Notes: 'Sử dụng cho incubation vi sinh, nhiệt độ ổn định, đã calibration gần đây'
        },
        {
          Equipment_ID: 'EQP-003',
          Equipment_Name: 'Cân phân tích Sartorius MSA225S',
          Category: 'Weighing Equipment',
          Brand: 'Sartorius',
          Model: 'MSA225S',
          Serial_Number: 'SA2023003',
          Purchase_Date: '2023-06-10',
          Purchase_Cost: 120000000,
          Location: 'R&D Lab - Weighing Station',
          Status: 'Active',
          Condition: 'Excellent',
          Last_Maintenance: '2024-12-20',
          Next_Maintenance: '2025-06-20',
          Maintenance_Interval: 180,
          Usage_Hours: 2100,
          Max_Capacity: '220g',
          Power_Rating: '0.1kW',
          Specifications: 'Độ chính xác: 0.1mg, Dải cân: 0-220g, Kết nối: USB, RS232',
          Supplier: 'Sartorius Vietnam',
          Warranty_Expiry: '2026-06-09',
          Responsible_Person: 'Phạm Thị Dung',
          Calibration_Due: '2025-03-10',
          Safety_Check_Due: '2025-02-01',
          Notes: 'Cân chính xác cao cho R&D, cần calibration định kỳ, tránh rung động'
        },
        {
          Equipment_ID: 'EQP-004',
          Equipment_Name: 'Máy đồng hóa Silverson L5M-A',
          Category: 'Processing Equipment',
          Brand: 'Silverson',
          Model: 'L5M-A',
          Serial_Number: 'SV2022004',
          Purchase_Date: '2022-08-25',
          Purchase_Cost: 95000000,
          Location: 'Pilot Plant - Line 1',
          Status: 'Active',
          Condition: 'Good',
          Last_Maintenance: '2024-11-30',
          Next_Maintenance: '2025-02-28',
          Maintenance_Interval: 90,
          Usage_Hours: 1850,
          Max_Capacity: '100L/batch',
          Power_Rating: '3.7kW',
          Specifications: 'Tốc độ: 500-10000 RPM, Rotor/Stator system, Variable speed control',
          Supplier: 'Silverson Asia',
          Warranty_Expiry: '2024-08-24',
          Responsible_Person: 'Hoàng Văn Em',
          Calibration_Due: '2025-05-25',
          Safety_Check_Due: '2025-01-25',
          Notes: 'Homogenizer cho texture thạch, cần thay rotor/stator sau 2000h'
        },
        {
          Equipment_ID: 'EQP-005',
          Equipment_Name: 'Tủ lạnh bảo quản mẫu Liebherr LKPv 1420',
          Category: 'Storage Equipment',
          Brand: 'Liebherr',
          Model: 'LKPv 1420',
          Serial_Number: 'LB2023005',
          Purchase_Date: '2023-04-12',
          Purchase_Cost: 65000000,
          Location: 'QC Lab - Sample Storage',
          Status: 'Active',
          Condition: 'Excellent',
          Last_Maintenance: '2024-10-15',
          Next_Maintenance: '2025-04-15',
          Maintenance_Interval: 180,
          Usage_Hours: 8760,
          Max_Capacity: '1361L',
          Power_Rating: '0.8kW',
          Specifications: 'Nhiệt độ: +1°C đến +15°C, Dung tích: 1361L, Cửa kính, LED lighting',
          Supplier: 'Liebherr Vietnam',
          Warranty_Expiry: '2026-04-11',
          Responsible_Person: 'Lê Văn Cường',
          Calibration_Due: '2025-04-12',
          Safety_Check_Due: '2025-02-10',
          Notes: 'Bảo quản mẫu thạch và nguyên liệu, nhiệt độ ổn định, cần defrost định kỳ'
        },
        {
          Equipment_ID: 'EQP-006',
          Equipment_Name: 'Máy đo pH Hanna HI-2020',
          Category: 'Testing Equipment',
          Brand: 'Hanna Instruments',
          Model: 'HI-2020',
          Serial_Number: 'HI2023006',
          Purchase_Date: '2023-09-05',
          Purchase_Cost: 25000000,
          Location: 'QC Lab - Chemical Analysis',
          Status: 'Active',
          Condition: 'Good',
          Last_Maintenance: '2025-01-05',
          Next_Maintenance: '2025-07-05',
          Maintenance_Interval: 180,
          Usage_Hours: 1200,
          Max_Capacity: 'N/A',
          Power_Rating: '0.05kW',
          Specifications: 'Dải pH: -2.00 đến 16.00, Độ chính xác: ±0.01 pH, Tự động nhiệt độ',
          Supplier: 'Hanna Vietnam',
          Warranty_Expiry: '2025-09-04',
          Responsible_Person: 'Phạm Thị Dung',
          Calibration_Due: '2025-02-05',
          Safety_Check_Due: '2025-01-20',
          Notes: 'pH meter chính cho QC, cần calibration hàng tuần, thay electrode định kỳ'
        },
        {
          Equipment_ID: 'EQP-007',
          Equipment_Name: 'Autoclave Tuttnauer 3870EA',
          Category: 'Sterilization Equipment',
          Brand: 'Tuttnauer',
          Model: '3870EA',
          Serial_Number: 'TT2022007',
          Purchase_Date: '2022-11-18',
          Purchase_Cost: 180000000,
          Location: 'QC Lab - Sterilization Room',
          Status: 'Active',
          Condition: 'Good',
          Last_Maintenance: '2024-11-20',
          Next_Maintenance: '2025-05-20',
          Maintenance_Interval: 180,
          Usage_Hours: 2400,
          Max_Capacity: '75L',
          Power_Rating: '6kW',
          Specifications: 'Nhiệt độ: 105-134°C, Áp suất: 15-30 PSI, Dung tích: 75L, Tự động',
          Supplier: 'Medical Equipment Co.',
          Warranty_Expiry: '2025-11-17',
          Responsible_Person: 'Lê Văn Cường',
          Calibration_Due: '2025-05-18',
          Safety_Check_Due: '2025-02-18',
          Notes: 'Sterilization cho glassware và media, cần kiểm tra pressure valve'
        },
        {
          Equipment_ID: 'EQP-008',
          Equipment_Name: 'Máy chiết xuất Soxhlet SER 148',
          Category: 'Extraction Equipment',
          Brand: 'Velp Scientifica',
          Model: 'SER 148',
          Serial_Number: 'VP2023008',
          Purchase_Date: '2023-07-22',
          Purchase_Cost: 55000000,
          Location: 'R&D Lab - Extraction Section',
          Status: 'Maintenance',
          Condition: 'Fair',
          Last_Maintenance: '2025-01-15',
          Next_Maintenance: '2025-04-15',
          Maintenance_Interval: 90,
          Usage_Hours: 980,
          Max_Capacity: '6 samples',
          Power_Rating: '2.2kW',
          Specifications: '6 vị trí, Nhiệt độ: 50-200°C, Tự động lift, Safety features',
          Supplier: 'Velp Vietnam',
          Warranty_Expiry: '2026-07-21',
          Responsible_Person: 'Trần Thị Bình',
          Calibration_Due: '2025-07-22',
          Safety_Check_Due: '2025-01-30',
          Notes: 'Đang maintenance do heating element, dự kiến hoàn thành 25/1/2025'
        },
        {
          Equipment_ID: 'EQP-009',
          Equipment_Name: 'Máy đóng gói vacuum DZ-400',
          Category: 'Packaging Equipment',
          Brand: 'Henkovac',
          Model: 'DZ-400',
          Serial_Number: 'HK2023009',
          Purchase_Date: '2023-12-08',
          Purchase_Cost: 75000000,
          Location: 'Pilot Plant - Packaging Area',
          Status: 'Active',
          Condition: 'Excellent',
          Last_Maintenance: '2024-12-10',
          Next_Maintenance: '2025-06-10',
          Maintenance_Interval: 180,
          Usage_Hours: 450,
          Max_Capacity: '400mm sealing',
          Power_Rating: '1.5kW',
          Specifications: 'Sealing length: 400mm, Pump capacity: 21m³/h, Digital control',
          Supplier: 'Packaging Solutions VN',
          Warranty_Expiry: '2026-12-07',
          Responsible_Person: 'Hoàng Văn Em',
          Calibration_Due: '2025-12-08',
          Safety_Check_Due: '2025-03-08',
          Notes: 'Mới mua, hoạt động tốt, dùng cho packaging samples và pilot batches'
        },
        {
          Equipment_ID: 'EQP-010',
          Equipment_Name: 'Tủ hút khí độc Labconco Protector',
          Category: 'Safety Equipment',
          Brand: 'Labconco',
          Model: 'Protector Echo',
          Serial_Number: 'LC2022010',
          Purchase_Date: '2022-05-30',
          Purchase_Cost: 140000000,
          Location: 'R&D Lab - Chemical Hood',
          Status: 'Active',
          Condition: 'Good',
          Last_Maintenance: '2024-11-25',
          Next_Maintenance: '2025-05-25',
          Maintenance_Interval: 180,
          Usage_Hours: 6200,
          Max_Capacity: '1.8m width',
          Power_Rating: '1.8kW',
          Specifications: 'Airflow: 100 FPM, HEPA filter, VAV system, Digital display',
          Supplier: 'Lab Safety Vietnam',
          Warranty_Expiry: '2025-05-29',
          Responsible_Person: 'Trần Thị Bình',
          Calibration_Due: '2025-05-30',
          Safety_Check_Due: '2025-02-28',
          Notes: 'Fume hood chính cho chemical work, cần thay HEPA filter sớm'
        }
      ]
      
      setEquipment(mockEquipment)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching equipment:', error)
      setLoading(false)
    }
  }

  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.Equipment_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.Brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.Category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || item.Status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateEquipment = (equipmentData) => {
    const newEquipment = {
      ...equipmentData,
      Equipment_ID: `EQP-${String(equipment.length + 1).padStart(3, '0')}`,
      Usage_Hours: 0,
      Last_Maintenance: new Date().toISOString().split('T')[0]
    }
    setEquipment([...equipment, newEquipment])
    setShowCreateModal(false)
  }

  const handleUpdateEquipment = (equipmentId, equipmentData) => {
    setEquipment(equipment.map(e => 
      e.Equipment_ID === equipmentId ? { ...e, ...equipmentData } : e
    ))
    setEditingEquipment(null)
  }

  const handleDeleteEquipment = (equipmentId) => {
    if (confirm('Bạn có chắc chắn muốn xóa thiết bị này?')) {
      setEquipment(equipment.filter(e => e.Equipment_ID !== equipmentId))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm thiết bị..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Maintenance">Maintenance</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
              <SelectItem value="Retired">Retired</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm Thiết bị Mới
        </Button>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEquipment.map((item) => (
          <Card key={item.Equipment_ID} className="gc-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{item.Equipment_Name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{item.Equipment_ID}</p>
                  <p className="text-sm text-blue-600 mt-1">{item.Brand} - {item.Model}</p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingEquipment(item)}
                    className="p-1 h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteEquipment(item.Equipment_ID)}
                    className="p-1 h-8 w-8 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Badge className={`gc-status-badge ${
                  item.Status === 'Active' ? 'gc-status-completed' :
                  item.Status === 'Maintenance' ? 'gc-status-pending' :
                  item.Status === 'Inactive' ? 'gc-status-idea' :
                  'gc-status-testing'
                }`}>
                  {item.Status}
                </Badge>
                <Badge className={`gc-condition-badge ${
                  item.Condition === 'Excellent' ? 'bg-green-100 text-green-800' :
                  item.Condition === 'Good' ? 'bg-blue-100 text-blue-800' :
                  item.Condition === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {item.Condition}
                </Badge>
                <Badge className="gc-type-badge bg-purple-100 text-purple-800">
                  {item.Category}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <p className="font-medium">{item.Location}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Serial:</span>
                  <p className="font-medium">{item.Serial_Number}</p>
                </div>
              </div>

              {/* Specifications */}
              <div className="text-sm">
                <span className="text-muted-foreground">Specifications:</span>
                <p className="text-blue-700 bg-blue-50 p-2 rounded text-xs mt-1 line-clamp-2">{item.Specifications}</p>
              </div>

              {/* Capacity & Power */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Capacity:</span>
                  <p className="font-semibold text-blue-600">{item.Max_Capacity}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Power:</span>
                  <p className="font-semibold text-green-600">{item.Power_Rating}</p>
                </div>
              </div>

              {/* Usage & Cost */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Usage Hours:</span>
                  <p className="font-medium">{item.Usage_Hours.toLocaleString()}h</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Purchase Cost:</span>
                  <p className="font-medium">{(item.Purchase_Cost / 1000000).toFixed(0)}M VND</p>
                </div>
              </div>

              {/* Responsible Person */}
              <div className="flex items-center space-x-2 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-muted-foreground">Responsible:</span>
                <span className="font-medium">{item.Responsible_Person}</span>
              </div>

              {/* Maintenance Info */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Maintenance Schedule</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Last:</span>
                    <p>{new Date(item.Last_Maintenance).toLocaleDateString('vi-VN')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Next:</span>
                    <p className={`${
                      new Date(item.Next_Maintenance) < new Date() ? 'text-red-600 font-semibold' : ''
                    }`}>
                      {new Date(item.Next_Maintenance).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Calibration & Safety */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Compliance</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Calibration Due:</span>
                    <p className={`${
                      new Date(item.Calibration_Due) < new Date() ? 'text-red-600 font-semibold' : ''
                    }`}>
                      {new Date(item.Calibration_Due).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Safety Check:</span>
                    <p className={`${
                      new Date(item.Safety_Check_Due) < new Date() ? 'text-red-600 font-semibold' : ''
                    }`}>
                      {new Date(item.Safety_Check_Due).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Warranty */}
              <div className="text-sm">
                <span className="text-muted-foreground">Warranty:</span>
                <p className={`${
                  new Date(item.Warranty_Expiry) < new Date() ? 'text-red-600' : 'text-green-600'
                } font-medium`}>
                  Until {new Date(item.Warranty_Expiry).toLocaleDateString('vi-VN')}
                </p>
              </div>

              {item.Notes && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="text-gray-700 bg-gray-50 p-2 rounded text-xs mt-1 line-clamp-2">{item.Notes}</p>
                </div>
              )}

              <div className="pt-2 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purchase Date:</span>
                  <span>{new Date(item.Purchase_Date).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Equipment Modal */}
      <EquipmentModal
        isOpen={showCreateModal || editingEquipment !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingEquipment(null)
        }}
        onSave={editingEquipment ? 
          (data) => handleUpdateEquipment(editingEquipment.Equipment_ID, data) :
          handleCreateEquipment
        }
        equipment={editingEquipment}
        title={editingEquipment ? 'Chỉnh sửa Thiết bị' : 'Thêm Thiết bị Mới'}
      />
    </div>
  )
}

// Equipment Modal Component
function EquipmentModal({ isOpen, onClose, onSave, equipment, title }) {
  const [formData, setFormData] = useState({
    Equipment_Name: '',
    Category: 'Laboratory Equipment',
    Brand: '',
    Model: '',
    Serial_Number: '',
    Purchase_Date: '',
    Purchase_Cost: 0,
    Location: '',
    Status: 'Active',
    Condition: 'Good',
    Maintenance_Interval: 90,
    Max_Capacity: '',
    Power_Rating: '',
    Specifications: '',
    Supplier: '',
    Warranty_Expiry: '',
    Responsible_Person: '',
    Notes: ''
  })

  useEffect(() => {
    if (equipment) {
      setFormData(equipment)
    } else {
      setFormData({
        Equipment_Name: '',
        Category: 'Laboratory Equipment',
        Brand: '',
        Model: '',
        Serial_Number: '',
        Purchase_Date: '',
        Purchase_Cost: 0,
        Location: '',
        Status: 'Active',
        Condition: 'Good',
        Maintenance_Interval: 90,
        Max_Capacity: '',
        Power_Rating: '',
        Specifications: '',
        Supplier: '',
        Warranty_Expiry: '',
        Responsible_Person: '',
        Notes: ''
      })
    }
  }, [equipment])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Cơ bản</TabsTrigger>
                <TabsTrigger value="specs">Thông số</TabsTrigger>
                <TabsTrigger value="maintenance">Bảo trì</TabsTrigger>
                <TabsTrigger value="other">Khác</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="equipment_name">Tên thiết bị *</Label>
                    <Input
                      id="equipment_name"
                      value={formData.Equipment_Name}
                      onChange={(e) => setFormData({...formData, Equipment_Name: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.Category} onValueChange={(value) => setFormData({...formData, Category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Laboratory Equipment">Laboratory Equipment</SelectItem>
                        <SelectItem value="Processing Equipment">Processing Equipment</SelectItem>
                        <SelectItem value="Mixing Equipment">Mixing Equipment</SelectItem>
                        <SelectItem value="Testing Equipment">Testing Equipment</SelectItem>
                        <SelectItem value="Storage Equipment">Storage Equipment</SelectItem>
                        <SelectItem value="Packaging Equipment">Packaging Equipment</SelectItem>
                        <SelectItem value="Safety Equipment">Safety Equipment</SelectItem>
                        <SelectItem value="Weighing Equipment">Weighing Equipment</SelectItem>
                        <SelectItem value="Sterilization Equipment">Sterilization Equipment</SelectItem>
                        <SelectItem value="Extraction Equipment">Extraction Equipment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      value={formData.Brand}
                      onChange={(e) => setFormData({...formData, Brand: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      value={formData.Model}
                      onChange={(e) => setFormData({...formData, Model: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="serial_number">Serial Number</Label>
                    <Input
                      id="serial_number"
                      value={formData.Serial_Number}
                      onChange={(e) => setFormData({...formData, Serial_Number: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.Location}
                      onChange={(e) => setFormData({...formData, Location: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="responsible_person">Responsible Person</Label>
                    <Input
                      id="responsible_person"
                      value={formData.Responsible_Person}
                      onChange={(e) => setFormData({...formData, Responsible_Person: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="condition">Condition</Label>
                    <Select value={formData.Condition} onValueChange={(value) => setFormData({...formData, Condition: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excellent">Excellent</SelectItem>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="specs" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="max_capacity">Max Capacity</Label>
                    <Input
                      id="max_capacity"
                      value={formData.Max_Capacity}
                      onChange={(e) => setFormData({...formData, Max_Capacity: e.target.value})}
                      className="gc-form-input"
                      placeholder="VD: 50L, 220g, 6 samples"
                    />
                  </div>

                  <div>
                    <Label htmlFor="power_rating">Power Rating</Label>
                    <Input
                      id="power_rating"
                      value={formData.Power_Rating}
                      onChange={(e) => setFormData({...formData, Power_Rating: e.target.value})}
                      className="gc-form-input"
                      placeholder="VD: 2.5kW, 1.2kW"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="specifications">Specifications</Label>
                    <Textarea
                      id="specifications"
                      value={formData.Specifications}
                      onChange={(e) => setFormData({...formData, Specifications: e.target.value})}
                      className="gc-form-input"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      value={formData.Supplier}
                      onChange={(e) => setFormData({...formData, Supplier: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="purchase_cost">Purchase Cost (VND)</Label>
                    <Input
                      id="purchase_cost"
                      type="number"
                      value={formData.Purchase_Cost}
                      onChange={(e) => setFormData({...formData, Purchase_Cost: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="purchase_date">Purchase Date</Label>
                    <Input
                      id="purchase_date"
                      type="date"
                      value={formData.Purchase_Date}
                      onChange={(e) => setFormData({...formData, Purchase_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="warranty_expiry">Warranty Expiry</Label>
                    <Input
                      id="warranty_expiry"
                      type="date"
                      value={formData.Warranty_Expiry}
                      onChange={(e) => setFormData({...formData, Warranty_Expiry: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="maintenance" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="maintenance_interval">Maintenance Interval (days)</Label>
                    <Input
                      id="maintenance_interval"
                      type="number"
                      value={formData.Maintenance_Interval}
                      onChange={(e) => setFormData({...formData, Maintenance_Interval: parseInt(e.target.value) || 90})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="text-center py-8">
                    <p className="text-gray-500">Maintenance dates sẽ được tính tự động dựa trên interval</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-4">
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.Notes}
                    onChange={(e) => setFormData({...formData, Notes: e.target.value})}
                    className="gc-form-input"
                    rows={4}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Costs Management Component với CRUD đầy đủ
function CostsManagement() {
  const [costs, setCosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingCost, setEditingCost] = useState(null)

  useEffect(() => {
    fetchCosts()
  }, [])

  const fetchCosts = async () => {
    try {
      const mockCosts = [
        {
          Cost_ID: 'CST-001',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Cost_Category: 'Ingredients',
          Cost_Item: 'Nước dừa tươi cao cấp',
          Supplier: 'Công ty TNHH Dừa Bến Tre',
          Budgeted_Amount: 25000000,
          Actual_Amount: 23500000,
          Variance: -1500000,
          Variance_Percent: -6.0,
          Cost_Per_Unit: 1200,
          Quantity: 19583,
          Unit: 'lít',
          Cost_Date: '2025-01-15',
          Status: 'Approved',
          Approved_By: 'Nguyễn Văn An',
          Notes: 'Giá tốt hơn dự kiến do mùa dừa, chất lượng đảm bảo',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-002',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Cost_Category: 'Equipment',
          Cost_Item: 'Thuê máy trộn công nghiệp',
          Supplier: 'Equipment Rental Co.',
          Budgeted_Amount: 8000000,
          Actual_Amount: 8500000,
          Variance: 500000,
          Variance_Percent: 6.25,
          Cost_Per_Unit: 500000,
          Quantity: 17,
          Unit: 'ngày',
          Cost_Date: '2025-01-12',
          Status: 'Approved',
          Approved_By: 'Trần Thị Bình',
          Notes: 'Phát sinh thêm 2 ngày do điều chỉnh công thức',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-003',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Cost_Category: 'Ingredients',
          Cost_Item: 'Marine Collagen Peptides',
          Supplier: 'Marine Collagen Solutions',
          Budgeted_Amount: 45000000,
          Actual_Amount: 42000000,
          Variance: -3000000,
          Variance_Percent: -6.67,
          Cost_Per_Unit: 1400,
          Quantity: 30000,
          Unit: 'gram',
          Cost_Date: '2025-01-18',
          Status: 'Approved',
          Approved_By: 'Nguyễn Văn An',
          Notes: 'Discount 7% cho đơn hàng lớn, chất lượng premium',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-004',
          Project_ID: 'PRJ-003',
          Project_Name: 'Đồ uống Collagen + Vitamin C Effervescent',
          Cost_Category: 'Testing',
          Cost_Item: 'Thử nghiệm vi sinh và hóa lý',
          Supplier: 'SGS Vietnam',
          Budgeted_Amount: 15000000,
          Actual_Amount: 16800000,
          Variance: 1800000,
          Variance_Percent: 12.0,
          Cost_Per_Unit: 350000,
          Quantity: 48,
          Unit: 'test',
          Cost_Date: '2025-01-20',
          Status: 'Pending',
          Approved_By: null,
          Notes: 'Phát sinh thêm test bổ sung theo yêu cầu regulatory',
          Budget_Period: '2025-Q1',
          Department: 'QC'
        },
        {
          Cost_ID: 'CST-005',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Cost_Category: 'Labor',
          Cost_Item: 'R&D Team - Development Phase',
          Supplier: 'Internal',
          Budgeted_Amount: 35000000,
          Actual_Amount: 32000000,
          Variance: -3000000,
          Variance_Percent: -8.57,
          Cost_Per_Unit: 800000,
          Quantity: 40,
          Unit: 'man-days',
          Cost_Date: '2025-01-16',
          Status: 'Approved',
          Approved_By: 'Nguyễn Văn An',
          Notes: 'Hiệu quả cao hơn dự kiến, hoàn thành sớm 5 ngày',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-006',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Cost_Category: 'Packaging',
          Cost_Item: 'Cup nhựa PP cao cấp với nắp',
          Supplier: 'Packaging Solutions VN',
          Budgeted_Amount: 12000000,
          Actual_Amount: 13200000,
          Variance: 1200000,
          Variance_Percent: 10.0,
          Cost_Per_Unit: 220,
          Quantity: 60000,
          Unit: 'cái',
          Cost_Date: '2025-01-14',
          Status: 'Approved',
          Approved_By: 'Hoàng Văn Em',
          Notes: 'Tăng giá do yêu cầu chất lượng cao hơn, food grade',
          Budget_Period: '2025-Q1',
          Department: 'Production'
        },
        {
          Cost_ID: 'CST-007',
          Project_ID: 'PRJ-004',
          Project_Name: 'Thạch dừa Sugar-Free cho Diabetic',
          Cost_Category: 'Ingredients',
          Cost_Item: 'Stevia Extract cao cấp',
          Supplier: 'Natural Sweeteners Co.',
          Budgeted_Amount: 28000000,
          Actual_Amount: 0,
          Variance: -28000000,
          Variance_Percent: -100.0,
          Cost_Per_Unit: 2800,
          Quantity: 10000,
          Unit: 'gram',
          Cost_Date: '2025-02-01',
          Status: 'Cancelled',
          Approved_By: null,
          Notes: 'Hủy do tìm được supplier tốt hơn với giá rẻ hơn 40%',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-008',
          Project_ID: 'PRJ-005',
          Project_Name: 'Thạch trái cây nhiệt đới Mix',
          Cost_Category: 'Marketing',
          Cost_Item: 'Market Research & Consumer Testing',
          Supplier: 'Nielsen Vietnam',
          Budgeted_Amount: 25000000,
          Actual_Amount: 24500000,
          Variance: -500000,
          Variance_Percent: -2.0,
          Cost_Per_Unit: 2450000,
          Quantity: 10,
          Unit: 'sessions',
          Cost_Date: '2025-01-22',
          Status: 'Approved',
          Approved_By: 'Võ Thị Phượng',
          Notes: 'Kết quả tích cực, consumer acceptance rate 78%',
          Budget_Period: '2025-Q1',
          Department: 'Marketing'
        },
        {
          Cost_ID: 'CST-009',
          Project_ID: 'PRJ-003',
          Project_Name: 'Đồ uống Collagen + Vitamin C Effervescent',
          Cost_Category: 'Equipment',
          Cost_Item: 'Máy tablet press cho effervescent',
          Supplier: 'Pharmaceutical Equipment Ltd',
          Budgeted_Amount: 180000000,
          Actual_Amount: 175000000,
          Variance: -5000000,
          Variance_Percent: -2.78,
          Cost_Per_Unit: 175000000,
          Quantity: 1,
          Unit: 'set',
          Cost_Date: '2025-01-10',
          Status: 'Approved',
          Approved_By: 'Nguyễn Văn An',
          Notes: 'Mua được máy cũ chất lượng tốt, tiết kiệm 5M',
          Budget_Period: '2025-Q1',
          Department: 'Production'
        },
        {
          Cost_ID: 'CST-010',
          Project_ID: 'PRJ-006',
          Project_Name: 'Đồ uống Protein Shake cho Gym',
          Cost_Category: 'Ingredients',
          Cost_Item: 'Whey Protein Isolate',
          Supplier: 'Protein World Asia',
          Budgeted_Amount: 55000000,
          Actual_Amount: 52000000,
          Variance: -3000000,
          Variance_Percent: -5.45,
          Cost_Per_Unit: 1300,
          Quantity: 40000,
          Unit: 'gram',
          Cost_Date: '2025-01-25',
          Status: 'Approved',
          Approved_By: 'Nguyễn Văn An',
          Notes: 'Protein chất lượng cao, certificate đầy đủ, giá tốt',
          Budget_Period: '2025-Q1',
          Department: 'R&D'
        },
        {
          Cost_ID: 'CST-011',
          Project_ID: 'PRJ-001',
          Project_Name: 'Thạch dừa vị Xoài Premium',
          Cost_Category: 'Utilities',
          Cost_Item: 'Điện năng cho pilot production',
          Supplier: 'EVN',
          Budgeted_Amount: 5000000,
          Actual_Amount: 5800000,
          Variance: 800000,
          Variance_Percent: 16.0,
          Cost_Per_Unit: 2900,
          Quantity: 2000,
          Unit: 'kWh',
          Cost_Date: '2025-01-17',
          Status: 'Approved',
          Approved_By: 'Hoàng Văn Em',
          Notes: 'Tăng do chạy thêm giờ để kịp deadline',
          Budget_Period: '2025-Q1',
          Department: 'Production'
        },
        {
          Cost_ID: 'CST-012',
          Project_ID: 'PRJ-002',
          Project_Name: 'Thạch nha đam Collagen Plus',
          Cost_Category: 'Regulatory',
          Cost_Item: 'Đăng ký sản phẩm với Bộ Y tế',
          Supplier: 'Regulatory Consulting Co.',
          Budgeted_Amount: 20000000,
          Actual_Amount: 22000000,
          Variance: 2000000,
          Variance_Percent: 10.0,
          Cost_Per_Unit: 22000000,
          Quantity: 1,
          Unit: 'dossier',
          Cost_Date: '2025-01-19',
          Status: 'In Progress',
          Approved_By: 'Lê Văn Cường',
          Notes: 'Phát sinh thêm chi phí do yêu cầu bổ sung documents',
          Budget_Period: '2025-Q1',
          Department: 'QC'
        }
      ]
      
      setCosts(mockCosts)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching costs:', error)
      setLoading(false)
    }
  }

  const filteredCosts = costs.filter(cost => {
    const matchesSearch = cost.Cost_Item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cost.Project_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cost.Supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || cost.Cost_Category === filterType
    return matchesSearch && matchesType
  })

  const handleCreateCost = (costData) => {
    const newCost = {
      ...costData,
      Cost_ID: `CST-${String(costs.length + 1).padStart(3, '0')}`,
      Variance: costData.Actual_Amount - costData.Budgeted_Amount,
      Variance_Percent: ((costData.Actual_Amount - costData.Budgeted_Amount) / costData.Budgeted_Amount * 100).toFixed(2)
    }
    setCosts([...costs, newCost])
    setShowCreateModal(false)
  }

  const handleUpdateCost = (costId, costData) => {
    const updatedData = {
      ...costData,
      Variance: costData.Actual_Amount - costData.Budgeted_Amount,
      Variance_Percent: ((costData.Actual_Amount - costData.Budgeted_Amount) / costData.Budgeted_Amount * 100).toFixed(2)
    }
    setCosts(costs.map(c => 
      c.Cost_ID === costId ? { ...c, ...updatedData } : c
    ))
    setEditingCost(null)
  }

  const handleDeleteCost = (costId) => {
    if (confirm('Bạn có chắc chắn muốn xóa cost entry này?')) {
      setCosts(costs.filter(c => c.Cost_ID !== costId))
    }
  }

  // Calculate summary stats
  const totalBudget = filteredCosts.reduce((sum, cost) => sum + cost.Budgeted_Amount, 0)
  const totalActual = filteredCosts.reduce((sum, cost) => sum + cost.Actual_Amount, 0)
  const totalVariance = totalActual - totalBudget
  const variancePercent = totalBudget > 0 ? (totalVariance / totalBudget * 100).toFixed(1) : 0

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="gc-spinner"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="gc-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold text-blue-600">{(totalBudget / 1000000).toFixed(0)}M</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gc-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Actual Spent</p>
                <p className="text-2xl font-bold text-green-600">{(totalActual / 1000000).toFixed(0)}M</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gc-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Variance</p>
                <p className={`text-2xl font-bold ${totalVariance >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {totalVariance >= 0 ? '+' : ''}{(totalVariance / 1000000).toFixed(1)}M
                </p>
              </div>
              <BarChart3 className={`h-8 w-8 ${totalVariance >= 0 ? 'text-red-500' : 'text-green-500'}`} />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gc-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Variance %</p>
                <p className={`text-2xl font-bold ${parseFloat(variancePercent) >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {parseFloat(variancePercent) >= 0 ? '+' : ''}{variancePercent}%
                </p>
              </div>
              <Target className={`h-8 w-8 ${parseFloat(variancePercent) >= 0 ? 'text-red-500' : 'text-green-500'}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="gc-search-container">
            <Search className="gc-search-icon h-4 w-4" />
            <Input
              placeholder="Tìm kiếm chi phí..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gc-search-input pl-10 w-64"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Loại chi phí" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="Ingredients">Ingredients</SelectItem>
              <SelectItem value="Equipment">Equipment</SelectItem>
              <SelectItem value="Testing">Testing</SelectItem>
              <SelectItem value="Labor">Labor</SelectItem>
              <SelectItem value="Packaging">Packaging</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Utilities">Utilities</SelectItem>
              <SelectItem value="Regulatory">Regulatory</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="gc-button-primary"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm Chi phí Mới
        </Button>
      </div>

      {/* Costs Table */}
      <Card className="gc-card">
        <CardHeader>
          <CardTitle>Chi tiết Chi phí</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Cost ID</th>
                  <th className="text-left p-2">Project</th>
                  <th className="text-left p-2">Item</th>
                  <th className="text-left p-2">Category</th>
                  <th className="text-right p-2">Budget</th>
                  <th className="text-right p-2">Actual</th>
                  <th className="text-right p-2">Variance</th>
                  <th className="text-center p-2">Status</th>
                  <th className="text-center p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCosts.map((cost) => (
                  <tr key={cost.Cost_ID} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{cost.Cost_ID}</td>
                    <td className="p-2">
                      <div className="max-w-32">
                        <p className="font-medium line-clamp-1">{cost.Project_Name}</p>
                        <p className="text-xs text-gray-500">{cost.Project_ID}</p>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="max-w-48">
                        <p className="font-medium line-clamp-2">{cost.Cost_Item}</p>
                        <p className="text-xs text-gray-500">{cost.Supplier}</p>
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge className="gc-type-badge bg-purple-100 text-purple-800">
                        {cost.Cost_Category}
                      </Badge>
                    </td>
                    <td className="p-2 text-right font-medium text-blue-600">
                      {(cost.Budgeted_Amount / 1000000).toFixed(1)}M
                    </td>
                    <td className="p-2 text-right font-medium text-green-600">
                      {(cost.Actual_Amount / 1000000).toFixed(1)}M
                    </td>
                    <td className="p-2 text-right">
                      <div className={`font-medium ${
                        cost.Variance >= 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {cost.Variance >= 0 ? '+' : ''}{(cost.Variance / 1000000).toFixed(1)}M
                      </div>
                      <div className={`text-xs ${
                        cost.Variance >= 0 ? 'text-red-500' : 'text-green-500'
                      }`}>
                        ({cost.Variance >= 0 ? '+' : ''}{cost.Variance_Percent}%)
                      </div>
                    </td>
                    <td className="p-2 text-center">
                      <Badge className={`gc-status-badge ${
                        cost.Status === 'Approved' ? 'gc-status-completed' :
                        cost.Status === 'Pending' ? 'gc-status-pending' :
                        cost.Status === 'In Progress' ? 'gc-status-active' :
                        'gc-status-testing'
                      }`}>
                        {cost.Status}
                      </Badge>
                    </td>
                    <td className="p-2 text-center">
                      <div className="flex justify-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingCost(cost)}
                          className="p-1 h-6 w-6"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCost(cost.Cost_ID)}
                          className="p-1 h-6 w-6 text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Cost Modal */}
      <CostModal
        isOpen={showCreateModal || editingCost !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingCost(null)
        }}
        onSave={editingCost ? 
          (data) => handleUpdateCost(editingCost.Cost_ID, data) :
          handleCreateCost
        }
        cost={editingCost}
        title={editingCost ? 'Chỉnh sửa Chi phí' : 'Thêm Chi phí Mới'}
      />
    </div>
  )
}

// Cost Modal Component
function CostModal({ isOpen, onClose, onSave, cost, title }) {
  const [formData, setFormData] = useState({
    Project_ID: '',
    Project_Name: '',
    Cost_Category: 'Ingredients',
    Cost_Item: '',
    Supplier: '',
    Budgeted_Amount: 0,
    Actual_Amount: 0,
    Cost_Per_Unit: 0,
    Quantity: 0,
    Unit: '',
    Cost_Date: '',
    Status: 'Pending',
    Approved_By: '',
    Notes: '',
    Budget_Period: '2025-Q1',
    Department: 'R&D'
  })

  useEffect(() => {
    if (cost) {
      setFormData(cost)
    } else {
      setFormData({
        Project_ID: '',
        Project_Name: '',
        Cost_Category: 'Ingredients',
        Cost_Item: '',
        Supplier: '',
        Budgeted_Amount: 0,
        Actual_Amount: 0,
        Cost_Per_Unit: 0,
        Quantity: 0,
        Unit: '',
        Cost_Date: '',
        Status: 'Pending',
        Approved_By: '',
        Notes: '',
        Budget_Period: '2025-Q1',
        Department: 'R&D'
      })
    }
  }, [cost])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 gc-modal-overlay flex items-center justify-center z-50 p-4">
      <div className="gc-modal-content w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Thông tin cơ bản</TabsTrigger>
                <TabsTrigger value="financial">Tài chính</TabsTrigger>
                <TabsTrigger value="approval">Phê duyệt</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="project_id">Project ID</Label>
                    <Input
                      id="project_id"
                      value={formData.Project_ID}
                      onChange={(e) => setFormData({...formData, Project_ID: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="project_name">Project Name</Label>
                    <Input
                      id="project_name"
                      value={formData.Project_Name}
                      onChange={(e) => setFormData({...formData, Project_Name: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cost_category">Cost Category</Label>
                    <Select value={formData.Cost_Category} onValueChange={(value) => setFormData({...formData, Cost_Category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ingredients">Ingredients</SelectItem>
                        <SelectItem value="Equipment">Equipment</SelectItem>
                        <SelectItem value="Testing">Testing</SelectItem>
                        <SelectItem value="Labor">Labor</SelectItem>
                        <SelectItem value="Packaging">Packaging</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Utilities">Utilities</SelectItem>
                        <SelectItem value="Regulatory">Regulatory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.Department} onValueChange={(value) => setFormData({...formData, Department: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="R&D">R&D</SelectItem>
                        <SelectItem value="QC">QC</SelectItem>
                        <SelectItem value="Production">Production</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="cost_item">Cost Item *</Label>
                    <Input
                      id="cost_item"
                      value={formData.Cost_Item}
                      onChange={(e) => setFormData({...formData, Cost_Item: e.target.value})}
                      className="gc-form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      value={formData.Supplier}
                      onChange={(e) => setFormData({...formData, Supplier: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cost_date">Cost Date</Label>
                    <Input
                      id="cost_date"
                      type="date"
                      value={formData.Cost_Date}
                      onChange={(e) => setFormData({...formData, Cost_Date: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="financial" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="budgeted_amount">Budgeted Amount (VND)</Label>
                    <Input
                      id="budgeted_amount"
                      type="number"
                      value={formData.Budgeted_Amount}
                      onChange={(e) => setFormData({...formData, Budgeted_Amount: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="actual_amount">Actual Amount (VND)</Label>
                    <Input
                      id="actual_amount"
                      type="number"
                      value={formData.Actual_Amount}
                      onChange={(e) => setFormData({...formData, Actual_Amount: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={formData.Quantity}
                      onChange={(e) => setFormData({...formData, Quantity: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={formData.Unit}
                      onChange={(e) => setFormData({...formData, Unit: e.target.value})}
                      className="gc-form-input"
                      placeholder="VD: kg, lít, cái, ngày"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cost_per_unit">Cost Per Unit (VND)</Label>
                    <Input
                      id="cost_per_unit"
                      type="number"
                      value={formData.Cost_Per_Unit}
                      onChange={(e) => setFormData({...formData, Cost_Per_Unit: parseInt(e.target.value) || 0})}
                      className="gc-form-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="budget_period">Budget Period</Label>
                    <Select value={formData.Budget_Period} onValueChange={(value) => setFormData({...formData, Budget_Period: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2025-Q1">2025-Q1</SelectItem>
                        <SelectItem value="2025-Q2">2025-Q2</SelectItem>
                        <SelectItem value="2025-Q3">2025-Q3</SelectItem>
                        <SelectItem value="2025-Q4">2025-Q4</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="approval" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.Status} onValueChange={(value) => setFormData({...formData, Status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Approved">Approved</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="approved_by">Approved By</Label>
                    <Input
                      id="approved_by"
                      value={formData.Approved_By}
                      onChange={(e) => setFormData({...formData, Approved_By: e.target.value})}
                      className="gc-form-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.Notes}
                      onChange={(e) => setFormData({...formData, Notes: e.target.value})}
                      className="gc-form-input"
                      rows={4}
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" className="gc-button-primary">
                <Save className="mr-2 h-4 w-4" />
                Lưu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Analytics Component
function Analytics() {
  return (
    <div className="text-center py-12">
      <BarChart3 className="mx-auto h-12 w-12 text-emerald-500 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Phân tích & Báo cáo</h2>
      <p className="text-gray-500 mb-6">Module đang được phát triển với đầy đủ tính năng analytics</p>
    </div>
  )
}

export default App

