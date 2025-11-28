'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Bot, Search, Cpu, MessageSquare, Code, Database, Globe, Shield } from 'lucide-react'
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

export default function AIAgentsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  const categories = [
    { id: 'all', name: 'All AI Agents' },
    { id: 'AI_AGENT', name: 'AI Assistants' },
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
          title: 'Customer Service AI Assistant',
          description: 'Intelligent chatbot for handling customer inquiries, support tickets, and providing 24/7 customer service with natural language processing.',
          category: 'AI_AGENT',
          price: 2999,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Code Review AI Agent',
          description: 'Automated code review assistant that analyzes code quality, suggests improvements, and enforces coding standards across multiple programming languages.',
          category: 'AI_AGENT',
          price: 1999,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Data Analysis AI Assistant',
          description: 'AI-powered data analysis tool that processes datasets, generates insights, creates visualizations, and provides predictive analytics.',
          category: 'AI_AGENT',
          price: 3499,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: 'Content Generation AI',
          description: 'Advanced AI agent for generating marketing content, blog posts, social media updates, and product descriptions with brand-specific tone.',
          category: 'AI_AGENT',
          price: 2499,
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          title: 'Microservices Architecture Design',
          description: 'Complete software design service for scalable microservices architecture, including API design, service discovery, and deployment strategies.',
          category: 'SOFTWARE_DESIGN',
          price: 5999,
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          title: 'Cloud Infrastructure Design',
          description: 'Enterprise-grade cloud architecture design with cost optimization, security best practices, and scalability planning.',
          category: 'SOFTWARE_DESIGN',
          price: 4999,
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          title: 'Technical Documentation Suite',
          description: 'Comprehensive documentation service including API docs, user guides, technical specifications, and knowledge base creation.',
          category: 'DOCS_SUPPORT',
          price: 1999,
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          title: 'AI Model Integration Service',
          description: 'End-to-end integration of AI models into existing systems, including preprocessing, model deployment, and monitoring.',
          category: 'AI_AGENT',
          price: 4499,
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
      alert('Please login to get started with AI agents')
      return
    }
    
    alert('Consultation booking functionality would be implemented here')
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI_AGENT':
        return <Bot className="w-6 h-6" />
      case 'SOFTWARE_DESIGN':
        return <Code className="w-6 h-6" />
      case 'DOCS_SUPPORT':
        return <MessageSquare className="w-6 h-6" />
      default:
        return <Cpu className="w-6 h-6" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI_AGENT':
        return 'bg-purple-500'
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
        return 'AI Agent'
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading AI agents...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12 sm:py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            AI Agents & Design Services
          </h1>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto">
            Custom AI agents and software design solutions to transform your business operations
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Custom AI Solutions</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Expert Design</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Enterprise Ready</span>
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
                placeholder="Search AI agents and services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm sm:text-base"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base w-full lg:w-auto"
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
            Showing <span className="font-semibold">{filteredProjects.length}</span> AI solutions
          </p>
        </div>
      </section>

      {/* AI Agents Grid */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <Bot className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">No AI solutions found</h3>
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
                      Premium
                    </Badge>
                  </div>
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="line-clamp-2 group-hover:text-purple-600 transition text-base sm:text-lg">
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
                          <Cpu className="w-3 h-3 mr-1" />
                          AI Powered
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <Shield className="w-3 h-3 mr-1" />
                          Enterprise Ready
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl sm:text-2xl font-bold text-gray-900">${project.price}</span>
                          <span className="text-xs sm:text-sm text-gray-500 block">Starting from</span>
                        </div>
                        <Button 
                          onClick={() => handleGetStarted(project.id)}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-sm sm:text-base px-3 sm:px-4 py-2"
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

      {/* Features Section */}
      <section className="py-12 sm:py-16 px-4 bg-purple-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">Why Choose Our AI Solutions?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Bot className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Custom AI Models</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Tailored AI solutions designed for your specific business needs</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Code className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Expert Development</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Built by experienced AI engineers and software architects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Scalable Solutions</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Designed to grow with your business requirements</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Database className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Data Security</h3>
                <p className="text-gray-600 text-xs sm:text-sm">Enterprise-grade security and compliance standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our AI experts to discuss your requirements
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