'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Users, 
  BookOpen, 
  Award, 
  Bot, 
  Wrench, 
  MessageSquare, 
  TrendingUp, 
  DollarSign,
  LogOut,
  Settings,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
  _count: {
    purchasedItems: number
    contacts: number
    chats: number
  }
}

interface Course {
  id: string
  title: string
  description: string
  price: number
  createdAt: string
}

interface Voucher {
  id: string
  platform: string
  price: number
  expiryDate: string
  createdAt: string
}

interface Project {
  id: string
  title: string
  description: string
  category: string
  price: number
  createdAt: string
}

interface Contact {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const router = useRouter()

  // Form states
  const [courseForm, setCourseForm] = useState({ title: '', description: '', price: '', imageURL: '' })
  const [voucherForm, setVoucherForm] = useState({ platform: '', price: '', expiryDate: '', description: '', imageURL: '' })
  const [projectForm, setProjectForm] = useState({ title: '', description: '', category: '', price: '', imageURL: '' })

  useEffect(() => {
    checkAuth()
    fetchData()
  }, [])

  const checkAuth = async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    try {
      const response = await fetch('/api/auth/user', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        if (data.user.role !== 'ADMIN') {
          router.push('/dashboard')
          return
        }
      } else {
        router.push('/login')
      }
    } catch (error) {
      router.push('/login')
    }
  }

  const fetchData = async () => {
    const token = localStorage.getItem('token')
    if (!token) return

    try {
      // Fetch users
      const usersResponse = await fetch('/api/admin/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (usersResponse.ok) {
        const usersData = await usersResponse.json()
        setUsers(usersData.users || [])
      }

      // Fetch courses
      const coursesResponse = await fetch('/api/courses')
      if (coursesResponse.ok) {
        const coursesData = await coursesResponse.json()
        setCourses(coursesData.courses || [])
      }

      // Fetch vouchers
      const vouchersResponse = await fetch('/api/vouchers')
      if (vouchersResponse.ok) {
        const vouchersData = await vouchersResponse.json()
        setVouchers(vouchersData.vouchers || [])
      }

      // Fetch projects
      const projectsResponse = await fetch('/api/projects')
      if (projectsResponse.ok) {
        const projectsData = await projectsResponse.json()
        setProjects(projectsData.projects || [])
      }

      // Fetch contacts
      const contactsResponse = await fetch('/api/contact', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (contactsResponse.ok) {
        const contactsData = await contactsResponse.json()
        setContacts(contactsData.contacts || [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    
    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(courseForm)
      })

      if (response.ok) {
        setCourseForm({ title: '', description: '', price: '', imageURL: '' })
        fetchData()
        alert('Course added successfully!')
      }
    } catch (error) {
      alert('Error adding course')
    }
  }

  const handleAddVoucher = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    
    try {
      const response = await fetch('/api/vouchers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(voucherForm)
      })

      if (response.ok) {
        setVoucherForm({ platform: '', price: '', expiryDate: '', description: '', imageURL: '' })
        fetchData()
        alert('Voucher added successfully!')
      }
    } catch (error) {
      alert('Error adding voucher')
    }
  }

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectForm)
      })

      if (response.ok) {
        setProjectForm({ title: '', description: '', category: '', price: '', imageURL: '' })
        fetchData()
        alert('Project added successfully!')
      }
    } catch (error) {
      alert('Error adding project')
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return
    
    const token = localStorage.getItem('token')
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        fetchData()
        alert('User deleted successfully!')
      }
    } catch (error) {
      alert('Error deleting user')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg"></div>
                <span className="text-lg sm:text-xl font-bold">NEXTUS Admin</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Header */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-red-100 text-sm sm:text-base">Manage your platform and track performance</p>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="py-6 sm:py-8 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 h-auto p-1">
              <TabsTrigger value="overview" className="text-xs sm:text-sm py-2 px-1">Overview</TabsTrigger>
              <TabsTrigger value="users" className="text-xs sm:text-sm py-2 px-1">Users</TabsTrigger>
              <TabsTrigger value="courses" className="text-xs sm:text-sm py-2 px-1">Courses</TabsTrigger>
              <TabsTrigger value="vouchers" className="text-xs sm:text-sm py-2 px-1">Vouchers</TabsTrigger>
              <TabsTrigger value="projects" className="text-xs sm:text-sm py-2 px-1">Projects</TabsTrigger>
              <TabsTrigger value="contacts" className="text-xs sm:text-sm py-2 px-1">Contacts</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">{users.length}</div>
                    <p className="text-xs text-muted-foreground">Registered users</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">
                      ${[
                        ...courses.map(c => c.price),
                        ...vouchers.map(v => v.price),
                        ...projects.map(p => p.price)
                      ].reduce((sum, price) => sum + price, 0).toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground">All time revenue</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">{courses.length}</div>
                    <p className="text-xs text-muted-foreground">Available courses</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Messages</CardTitle>
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">{contacts.length}</div>
                    <p className="text-xs text-muted-foreground">Contact messages</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Recent Activity</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Latest platform activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New user registration</p>
                        <p className="text-xs text-gray-500">2 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New course purchased</p>
                        <p className="text-xs text-gray-500">15 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New contact message</p>
                        <p className="text-xs text-gray-500">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Users Management</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Manage registered users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div key={user.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg gap-3">
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <Users className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm sm:text-base">{user.name || 'No name'}</p>
                            <p className="text-xs sm:text-sm text-gray-500">{user.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'} className="text-xs">
                                {user.role}
                              </Badge>
                              <span className="text-xs text-gray-500">
                                {user._count.purchasedItems} purchases
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 self-end sm:self-auto">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="courses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Course Management</CardTitle>
                  <CardDescription>Add and manage courses</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddCourse} className="space-y-4 mb-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="courseTitle">Course Title</Label>
                        <Input
                          id="courseTitle"
                          value={courseForm.title}
                          onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                          placeholder="Enter course title"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="coursePrice">Price</Label>
                        <Input
                          id="coursePrice"
                          type="number"
                          value={courseForm.price}
                          onChange={(e) => setCourseForm({...courseForm, price: e.target.value})}
                          placeholder="Enter price"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="courseDescription">Description</Label>
                      <Textarea
                        id="courseDescription"
                        value={courseForm.description}
                        onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                        placeholder="Enter course description"
                        required
                      />
                    </div>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Course
                    </Button>
                  </form>

                  <div className="space-y-4">
                    {courses.map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-gray-500">${course.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vouchers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Voucher Management</CardTitle>
                  <CardDescription>Add and manage exam vouchers</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddVoucher} className="space-y-4 mb-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="voucherPlatform">Platform</Label>
                        <Select value={voucherForm.platform} onValueChange={(value) => setVoucherForm({...voucherForm, platform: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select platform" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AWS">AWS</SelectItem>
                            <SelectItem value="Azure">Azure</SelectItem>
                            <SelectItem value="GCP">GCP</SelectItem>
                            <SelectItem value="CompTIA">CompTIA</SelectItem>
                            <SelectItem value="Cisco">Cisco</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="voucherPrice">Price</Label>
                        <Input
                          id="voucherPrice"
                          type="number"
                          value={voucherForm.price}
                          onChange={(e) => setVoucherForm({...voucherForm, price: e.target.value})}
                          placeholder="Enter price"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="voucherExpiry">Expiry Date</Label>
                        <Input
                          id="voucherExpiry"
                          type="date"
                          value={voucherForm.expiryDate}
                          onChange={(e) => setVoucherForm({...voucherForm, expiryDate: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="voucherDescription">Description</Label>
                      <Textarea
                        id="voucherDescription"
                        value={voucherForm.description}
                        onChange={(e) => setVoucherForm({...voucherForm, description: e.target.value})}
                        placeholder="Enter voucher description"
                      />
                    </div>
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Voucher
                    </Button>
                  </form>

                  <div className="space-y-4">
                    {vouchers.map((voucher) => (
                      <div key={voucher.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{voucher.platform} Certification</p>
                          <p className="text-sm text-gray-500">${voucher.price} • Expires: {new Date(voucher.expiryDate).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Management</CardTitle>
                  <CardDescription>Add and manage projects</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddProject} className="space-y-4 mb-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="projectTitle">Project Title</Label>
                        <Input
                          id="projectTitle"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                          placeholder="Enter project title"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="projectCategory">Category</Label>
                        <Select value={projectForm.category} onValueChange={(value) => setProjectForm({...projectForm, category: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AI_AGENT">AI Agent</SelectItem>
                            <SelectItem value="SOFTWARE_DESIGN">Software Design</SelectItem>
                            <SelectItem value="DOCS_SUPPORT">Documentation Support</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="projectPrice">Price</Label>
                        <Input
                          id="projectPrice"
                          type="number"
                          value={projectForm.price}
                          onChange={(e) => setProjectForm({...projectForm, price: e.target.value})}
                          placeholder="Enter price"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="projectDescription">Description</Label>
                      <Textarea
                        id="projectDescription"
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                        placeholder="Enter project description"
                        required
                      />
                    </div>
                    <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Project
                    </Button>
                  </form>

                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{project.title}</p>
                          <p className="text-sm text-gray-500">${project.price} • {project.category}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="contacts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Messages</CardTitle>
                  <CardDescription>View and respond to contact form submissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contacts.map((contact) => (
                      <div key={contact.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium">{contact.name}</p>
                            <p className="text-sm text-gray-500">{contact.email}</p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{contact.message}</p>
                        <div className="mt-3 flex items-center space-x-2">
                          <Button size="sm" variant="outline">Reply</Button>
                          <Button size="sm" variant="outline">Mark as Read</Button>
                        </div>
                      </div>
                    ))}
                    {contacts.length === 0 && (
                      <div className="text-center py-8">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No contact messages yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}