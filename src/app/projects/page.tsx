'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Wrench, Search, Code, FileText, Users, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import WhatsAppWidget from '@/components/WhatsAppWidget'

interface Project {
  id: string
  title: string
  description: string
  category: string
  price: number
  imageURL?: string
  createdAt: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'AI_AGENT', name: 'AI Agent Development' },
    { id: 'SOFTWARE_DESIGN', name: 'Software Design' },
    { id: 'DOCS_SUPPORT', name: 'Documentation Support' }
  ]

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    filterProjects()
  }, [projects, searchTerm, selectedCategory])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects')
      const data = await response.json()
      
      // Mock data for demonstration
      const mockProjects: Project[] = [
        {
          id: '1',
          title: 'Full-Stack Web Application Development',
          description: 'End-to-end development of modern web applications using React, Node.js, and cloud databases. Includes UI/UX design, API development, testing, and deployment.',
          category: 'SOFTWARE_DESIGN',
          price: 15000,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Mobile App Development Suite',
          description: 'Native and cross-platform mobile application development for iOS and Android. Complete solution from concept to app store deployment.',
          category: 'SOFTWARE_DESIGN',
          price: 20000,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Technical Documentation Package',
          description: 'Comprehensive technical documentation including API docs, user manuals, installation guides, and knowledge base creation with maintenance support.',
          category: 'DOCS_SUPPORT',
          price: 5000,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: 'Enterprise Software Architecture',
          description: 'Design and implementation of scalable enterprise software architecture. Includes microservices, cloud integration, and security best practices.',
          category: 'SOFTWARE_DESIGN',
          price: 25000,
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          title: 'AI Integration Project',
          description: 'Complete AI integration into existing systems. Includes model selection, data preprocessing, API development, and performance optimization.',
          category: 'AI_AGENT',
          price: 18000,
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          title: 'API Development & Integration',
          description: 'RESTful API design, development, and integration services. Includes documentation, testing, and third-party system integration.',
          category: 'SOFTWARE_DESIGN',
          price: 8000,
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          title: 'User Documentation Portal',
          description: 'Creation of comprehensive user documentation portals with interactive guides, video tutorials, and searchable knowledge base.',
          category: 'DOCS_SUPPORT',
          price: 6000,
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          title: 'Custom Chatbot Development',
          description: 'Custom AI chatbot development for customer service, sales, or internal support. Includes NLP training and integration with existing systems.',
          category: 'AI_AGENT',
          price: 12000,
          createdAt: new Date().toISOString()
        }
      ]
      
      setProjects(data.projects || mockProjects)
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterProjects = () => {
    let filtered = projects

    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project => project.category === selectedCategory)
    }

    setFilteredProjects(filtered)
  }

  const handleGetStarted = async (projectId: string) => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login to get started with projects')
      return
    }
    
    alert('Project consultation functionality would be implemented here')
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI_AGENT':
        return <Wrench className="w-6 h-6" />
      case 'SOFTWARE_DESIGN':
        return <Code className="w-6 h-6" />
      case 'DOCS_SUPPORT':
        return <FileText className="w-6 h-6" />
      default:
        return <Wrench className="w-6 h-6" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI_AGENT':
        return 'bg-orange-500'
      case 'SOFTWARE_DESIGN':
        return 'bg-blue-500'
      case 'DOCS_SUPPORT':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'AI_AGENT':
        return 'AI Development'
      case 'SOFTWARE_DESIGN':
        return 'Software Design'
      case 'DOCS_SUPPORT':
        return 'Documentation'
      default:
        return 'Other'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading project services...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-12 sm:py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Project & Development Services
          </h1>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto">
            Complete project development, software design, and documentation support for your business
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Wrench className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Expert Development</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Code className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Custom Solutions</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-6 sm:py-8 px-4 bg-white border-b">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <Input
                type="text"
                placeholder="Search project services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm sm:text-base"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm sm:text-base w-full lg:w-auto"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <section className="py-3 sm:py-4 px-4 bg-gray-100">
        <div className="container mx-auto">
          <p className="text-gray-600 text-sm sm:text-base">
            Showing <span className="font-semibold">{filteredProjects.length}</span> project services
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <Wrench className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">No project services found</h3>
              <p className="text-gray-500 text-sm sm:text-base">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden group">
                  <div className={`aspect-video ${getCategoryColor(project.category)} flex items-center justify-center relative`}>
                    <div className="w-8 h-8 sm:w-12 sm:h-12 text-white">
                      {getCategoryIcon(project.category)}
                    </div>
                    <Badge className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white text-gray-900 text-xs sm:text-sm">
                      {getCategoryName(project.category)}
                    </Badge>
                    <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-yellow-500 text-white text-xs">
                      Professional
                    </Badge>
                  </div>
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="line-clamp-2 group-hover:text-orange-600 transition text-base sm:text-lg">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-sm sm:text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          <Users className="w-3 h-3 mr-1" />
                          Team Support
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          Timely Delivery
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl sm:text-2xl font-bold text-gray-900">${project.price.toLocaleString()}</span>
                          <span className="text-xs sm:text-sm text-gray-500 block">Project-based</span>
                        </div>
                        <Button 
                          onClick={() => handleGetStarted(project.id)}
                          className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-sm sm:text-base px-3 sm:px-4 py-2"
                        >
                          Get Started
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 sm:py-16 px-4 bg-orange-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">Our Development Process</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-orange-600">1</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Consultation</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Understanding your requirements and business objectives</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-orange-600">2</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Planning</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Creating detailed project roadmap and architecture</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-orange-600">3</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Development</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Agile development with regular updates and feedback</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-orange-600">4</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Delivery</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Testing, deployment, and ongoing support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your ideas to life with our expert development team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-sm sm:text-base px-6 sm:px-8">
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900 text-sm sm:text-base px-6 sm:px-8">
              View Portfolio
            </Button>
          </div>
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