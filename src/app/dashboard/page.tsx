'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, Award, Bot, Wrench, User, LogOut, Settings, MessageSquare, TrendingUp, Clock, Star } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface PurchasedItem {
  id: string
  itemType: string
  purchaseDate: string
  course?: {
    id: string
    title: string
    description: string
    price: number
  }
  voucher?: {
    id: string
    platform: string
    price: number
    expiryDate: string
  }
  project?: {
    id: string
    title: string
    description: string
    price: number
    category: string
  }
}

interface UserData {
  id: string
  name: string
  email: string
  role: string
  purchasedItems: PurchasedItem[]
}

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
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
        setUser(data.user)
      } else {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.push('/login')
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  const getItemIcon = (itemType: string) => {
    switch (itemType) {
      case 'COURSE':
        return <BookOpen className="w-5 h-5" />
      case 'VOUCHER':
        return <Award className="w-5 h-5" />
      case 'PROJECT':
        return <Wrench className="w-5 h-5" />
      default:
        return <BookOpen className="w-5 h-5" />
    }
  }

  const getItemBadgeColor = (itemType: string) => {
    switch (itemType) {
      case 'COURSE':
        return 'bg-blue-100 text-blue-800'
      case 'VOUCHER':
        return 'bg-green-100 text-green-800'
      case 'PROJECT':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPurchasedItemsByType = (type: string) => {
    if (!user) return []
    return user.purchasedItems.filter(item => item.itemType === type)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                <span className="text-lg sm:text-xl font-bold">NEXTUS</span>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition text-sm">Home</Link>
              <Link href="/courses" className="text-gray-600 hover:text-gray-900 transition text-sm">Courses</Link>
              <Link href="/vouchers" className="text-gray-600 hover:text-gray-900 transition text-sm">Vouchers</Link>
              <Link href="/ai-agents" className="text-gray-600 hover:text-gray-900 transition text-sm">AI Agents</Link>
              <Link href="/projects" className="text-gray-600 hover:text-gray-900 transition text-sm">Projects</Link>
            </div>
            
            {/* User Actions */}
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
          
          {/* Mobile Navigation */}
          <div className="lg:hidden mt-3 pt-3 border-t flex flex-wrap gap-2">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition text-sm px-2 py-1">Home</Link>
            <Link href="/courses" className="text-gray-600 hover:text-gray-900 transition text-sm px-2 py-1">Courses</Link>
            <Link href="/vouchers" className="text-gray-600 hover:text-gray-900 transition text-sm px-2 py-1">Vouchers</Link>
            <Link href="/ai-agents" className="text-gray-600 hover:text-gray-900 transition text-sm px-2 py-1">AI Agents</Link>
            <Link href="/projects" className="text-gray-600 hover:text-gray-900 transition text-sm px-2 py-1">Projects</Link>
            <Button variant="outline" size="sm" className="sm:hidden">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </nav>

      {/* Dashboard Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
              <p className="text-blue-100 text-sm sm:text-base">Manage your learning journey and track your progress</p>
            </div>
            <div className="flex lg:hidden items-center justify-around bg-white/10 rounded-lg p-4">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold">{user.purchasedItems.length}</div>
                <div className="text-xs sm:text-sm text-blue-100">Total Items</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold">
                  {user.purchasedItems.filter(item => item.itemType === 'COURSE').length}
                </div>
                <div className="text-xs sm:text-sm text-blue-100">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold">
                  {user.purchasedItems.filter(item => item.itemType === 'VOUCHER').length}
                </div>
                <div className="text-xs sm:text-sm text-blue-100">Vouchers</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{user.purchasedItems.length}</div>
                <div className="text-sm text-blue-100">Total Items</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {user.purchasedItems.filter(item => item.itemType === 'COURSE').length}
                </div>
                <div className="text-sm text-blue-100">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {user.purchasedItems.filter(item => item.itemType === 'VOUCHER').length}
                </div>
                <div className="text-sm text-blue-100">Vouchers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="py-6 sm:py-8 px-4">
        <div className="container mx-auto">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1">
              <TabsTrigger value="overview" className="text-xs sm:text-sm py-2 px-2">Overview</TabsTrigger>
              <TabsTrigger value="courses" className="text-xs sm:text-sm py-2 px-2">Courses</TabsTrigger>
              <TabsTrigger value="vouchers" className="text-xs sm:text-sm py-2 px-2">Vouchers</TabsTrigger>
              <TabsTrigger value="projects" className="text-xs sm:text-sm py-2 px-2">Projects</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">
                      ${user.purchasedItems.reduce((total, item) => {
                        const price = item.course?.price || item.voucher?.price || item.project?.price || 0
                        return total + price
                      }, 0).toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground">Lifetime investment</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">
                      {user.purchasedItems.filter(item => item.itemType === 'COURSE').length}
                    </div>
                    <p className="text-xs text-muted-foreground">In progress</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Certifications</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">
                      {user.purchasedItems.filter(item => item.itemType === 'VOUCHER').length}
                    </div>
                    <p className="text-xs text-muted-foreground">Exam vouchers</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Projects</CardTitle>
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl sm:text-2xl font-bold">
                      {user.purchasedItems.filter(item => item.itemType === 'PROJECT').length}
                    </div>
                    <p className="text-xs text-muted-foreground">Active services</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Recent Activity</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Your latest purchases and activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {user.purchasedItems.slice(0, 5).map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 sm:space-x-4">
                        <div className="flex-shrink-0">
                          {getItemIcon(item.itemType)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.course?.title || item.voucher?.platform || item.project?.title}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500">
                            Purchased on {new Date(item.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={`text-xs ${getItemBadgeColor(item.itemType)}`}>
                          {item.itemType}
                        </Badge>
                      </div>
                    ))}
                    {user.purchasedItems.length === 0 && (
                      <div className="text-center py-6 sm:py-8">
                        <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-sm sm:text-base">No purchases yet</p>
                        <Button className="mt-4 text-sm sm:text-base" asChild>
                          <Link href="/courses">Browse Courses</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="courses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">My Courses</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Access your purchased courses and track progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {getPurchasedItemsByType('COURSE').map((item) => (
                      <Card key={item.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3 sm:pb-4">
                          <div className="aspect-video bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                            <BookOpen className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                          </div>
                          <CardTitle className="text-base sm:text-lg line-clamp-2">
                            {item.course?.title}
                          </CardTitle>
                          <CardDescription className="line-clamp-3 text-sm sm:text-base">
                            {item.course?.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="hidden sm:inline">Last accessed: Today</span>
                              <span className="sm:hidden">Today</span>
                            </div>
                            <Button size="sm" className="text-xs sm:text-sm">Continue</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {getPurchasedItemsByType('COURSE').length === 0 && (
                      <div className="col-span-full text-center py-8 sm:py-12">
                        <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">No courses yet</h3>
                        <p className="text-gray-500 mb-4 text-sm sm:text-base">Start your learning journey today</p>
                        <Button className="text-sm sm:text-base" asChild>
                          <Link href="/courses">Browse Courses</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vouchers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">My Vouchers</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Manage your certification exam vouchers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {getPurchasedItemsByType('VOUCHER').map((item) => (
                      <Card key={item.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3 sm:pb-4">
                          <div className="aspect-video bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                            <Award className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                          </div>
                          <CardTitle className="text-base sm:text-lg">
                            {item.voucher?.platform} Certification
                          </CardTitle>
                          <CardDescription className="text-sm sm:text-base">
                            Exam voucher for {item.voucher?.platform} certification
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                              <span className="text-gray-500">Valid until:</span>
                              <span className="font-medium">
                                {item.voucher?.expiryDate && new Date(item.voucher.expiryDate).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                              <span className="text-gray-500">Status:</span>
                              <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                            </div>
                            <Button size="sm" className="w-full mt-4 text-xs sm:text-sm">View Voucher</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {getPurchasedItemsByType('VOUCHER').length === 0 && (
                      <div className="col-span-full text-center py-8 sm:py-12">
                        <Award className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">No vouchers yet</h3>
                        <p className="text-gray-500 mb-4 text-sm sm:text-base">Get certified with our exam vouchers</p>
                        <Button className="text-sm sm:text-base" asChild>
                          <Link href="/vouchers">Browse Vouchers</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">My Projects</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Track your active projects and services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {getPurchasedItemsByType('PROJECT').map((item) => (
                      <Card key={item.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3 sm:pb-4">
                          <div className="aspect-video bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                            <Wrench className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                          </div>
                          <CardTitle className="text-base sm:text-lg line-clamp-2">
                            {item.project?.title}
                          </CardTitle>
                          <CardDescription className="line-clamp-3 text-sm sm:text-base">
                            {item.project?.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                              <span className="text-gray-500">Category:</span>
                              <Badge variant="outline" className="text-xs">{item.project?.category}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                              <span className="text-gray-500">Status:</span>
                              <Badge className="bg-blue-100 text-blue-800 text-xs">In Progress</Badge>
                            </div>
                            <Button size="sm" className="w-full mt-4 text-xs sm:text-sm">View Details</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {getPurchasedItemsByType('PROJECT').length === 0 && (
                      <div className="col-span-full text-center py-8 sm:py-12">
                        <Wrench className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">No projects yet</h3>
                        <p className="text-gray-500 mb-4 text-sm sm:text-base">Start your next project with us</p>
                        <Button className="text-sm sm:text-base" asChild>
                          <Link href="/projects">Browse Projects</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Floating Chat Button */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full w-12 h-12 sm:w-14 sm:h-14 p-0">
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
      </div>
    </div>
  )
}