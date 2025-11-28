'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { BookOpen, Clock, Users, Star, Search } from 'lucide-react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import WhatsAppWidget from '@/components/WhatsAppWidget'

interface Course {
  id: string
  title: string
  description: string
  price: number
  imageURL?: string
  createdAt: string
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    filterCourses()
  }, [courses, searchTerm])

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses')
      const data = await response.json()
      
      // Mock data for demonstration
      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'AWS Cloud Practitioner Complete Course',
          description: 'Master AWS fundamentals and prepare for the Cloud Practitioner certification. Learn core AWS services, pricing, and architecture best practices.',
          price: 89.99,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Machine Learning with Python',
          description: 'Learn machine learning algorithms, neural networks, and deep learning using Python. Build real-world ML projects from scratch.',
          price: 129.99,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'React.js Complete Developer Course',
          description: 'Master React.js from basics to advanced concepts. Build modern web applications with hooks, context, and Redux.',
          price: 79.99,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: 'Azure Administrator Associate',
          description: 'Prepare for AZ-104 certification. Learn Azure services, virtual machines, networking, and security management.',
          price: 99.99,
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          title: 'Data Science with R',
          description: 'Comprehensive data science course using R. Learn data manipulation, visualization, statistical analysis, and machine learning.',
          price: 119.99,
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          title: 'DevOps with Docker and Kubernetes',
          description: 'Master containerization, orchestration, and CI/CD pipelines. Build scalable DevOps workflows.',
          price: 109.99,
          createdAt: new Date().toISOString()
        }
      ]
      
      setCourses(data.courses || mockCourses)
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterCourses = () => {
    let filtered = courses

    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredCourses(filtered)
  }

  const handleEnroll = async (courseId: string) => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login to enroll in courses')
      return
    }
    
    alert('Enrollment functionality would be implemented here')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading courses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Premium Online Courses
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Expert-led courses designed to accelerate your career in technology and business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Users className="w-5 h-5" />
              <span>10,000+ Students</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Star className="w-5 h-5" />
              <span>4.9 Rating</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <BookOpen className="w-5 h-5" />
              <span>{courses.length}+ Courses</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="container mx-auto">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow group overflow-hidden">
                  <div className="aspect-video bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center relative">
                    <BookOpen className="w-16 h-16 text-white" />
                    <Badge className="absolute top-4 left-4 bg-red-500">Bestseller</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="line-clamp-2 group-hover:text-blue-600 transition text-lg">
                          {course.title}
                        </CardTitle>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">4.8</span>
                      </div>
                    </div>
                    <CardDescription className="line-clamp-3">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>8 weeks</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>1,234 students</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                      <div>
                        <span className="text-lg sm:text-xl font-bold text-gray-900">${course.price}</span>
                        <span className="text-xs sm:text-sm text-gray-500 line-through ml-1 sm:ml-2 block sm:inline">$199</span>
                      </div>
                      <Button 
                        onClick={() => handleEnroll(course.id)}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-xs sm:text-sm h-8 sm:h-10 px-3 sm:px-4"
                      >
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                <span className="text-xl font-bold">NEXTUS</span>
              </div>
              <p className="text-gray-400 text-sm sm:text-base">
                Transform your career with comprehensive learning and development solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/courses" className="hover:text-white transition text-sm">Courses</Link></li>
                <li><Link href="/vouchers" className="hover:text-white transition text-sm">Vouchers</Link></li>
                <li><Link href="/ai-agents" className="hover:text-white transition text-sm">AI Agents</Link></li>
                <li><Link href="/projects" className="hover:text-white transition text-sm">Projects</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition text-sm">About Us</Link></li>
                <li><Link href="/careers" className="hover:text-white transition text-sm">Careers</Link></li>
                <li><Link href="/blog" className="hover:text-white transition text-sm">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-white transition text-sm">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition text-sm">Help Center</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition text-sm">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition text-sm">Terms of Service</Link></li>
                <li><Link href="/faq" className="hover:text-white transition text-sm">FAQ</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p className="text-sm">&copy; 2024 NEXTUS. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <WhatsAppWidget />
    </div>
  )
}