'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { BookOpen, Award, Bot, Wrench, MessageSquare, Star, Users, TrendingUp, Send, Calendar, Eye } from 'lucide-react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import WhatsAppWidget from '@/components/WhatsAppWidget'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [contactLoading, setContactLoading] = useState(false)
  const [contactMessage, setContactMessage] = useState('')

  const carouselItems = [
    {
      title: "Premium Courses",
      description: "Expert-led courses in cloud computing, AI, and software development",
      icon: <BookOpen className="w-12 h-12" />,
      color: "bg-blue-500"
    },
    {
      title: "Exam Vouchers",
      description: "Official certification vouchers for AWS, Azure, GCP, and more",
      icon: <Award className="w-12 h-12" />,
      color: "bg-green-500"
    },
    {
      title: "AI Agent Design",
      description: "Custom AI agents tailored to your business needs",
      icon: <Bot className="w-12 h-12" />,
      color: "bg-purple-500"
    },
    {
      title: "Project Support",
      description: "End-to-end project development and documentation support",
      icon: <Wrench className="w-12 h-12" />,
      color: "bg-orange-500"
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Cloud Developer",
      content: "NEXTUS helped me achieve my AWS certification with their excellent courses and voucher support.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "AI Engineer",
      content: "The AI agent design service transformed our business operations. Highly recommended!",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "Project Manager",
      content: "Great platform for professional development and project support. The team is amazing!",
      rating: 5
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [carouselItems.length])

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setContactLoading(true)
    setContactMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      })

      if (response.ok) {
        setContactMessage('Message sent successfully! We\'ll get back to you soon.')
        setContactForm({ name: '', email: '', message: '' })
      } else {
        const errorData = await response.json()
        setContactMessage(errorData.error || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      setContactMessage('An error occurred. Please try again.')
    } finally {
      setContactLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8">
              <Badge className="w-fit bg-blue-100 text-blue-800 hover:bg-blue-200 text-sm">
                🚀 Transform Your Career
              </Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Learn, Certify, and
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  {" "}Build with AI
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
                Access premium courses, certification vouchers, AI agent design, and project support all in one platform. Elevate your skills and career with NEXTUS.
              </p>
              
              {/* Ready to Start Section */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ready to Start Your Project?</h3>
                <p className="text-gray-600 mb-6">Let's discuss how we can help bring your ideas to life with our expert development team</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" asChild>
                    <Link href="#contact">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Consultation
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/projects">
                      <Eye className="w-4 h-4 mr-2" />
                      View Portfolio
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" asChild>
                  <Link href="/courses">Explore Courses</Link>
                </Button>
                <Button size="lg" variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Live Chat Support
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                  <span className="text-xs sm:text-sm text-gray-600">10,000+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                  <span className="text-xs sm:text-sm text-gray-600">4.9 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                  <span className="text-xs sm:text-sm text-gray-600">95% Success Rate</span>
                </div>
              </div>
            </div>
            <div className="relative lg:mt-0 mt-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
                <Carousel className="w-full">
                  <CarouselContent>
                    {carouselItems.map((item, index) => (
                      <CarouselItem key={index}>
                        <div className="flex flex-col items-center justify-center p-6 sm:p-8 text-center space-y-4">
                          <div className={`${item.color} p-4 rounded-2xl text-white`}>
                            {item.icon}
                          </div>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold">{item.title}</h3>
                          <p className="text-sm sm:text-base text-gray-600">{item.description}</p>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for your learning and development journey
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <Card id="courses" className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center sm:text-left">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Online Courses</CardTitle>
                <CardDescription>
                  Expert-led courses in cloud computing, AI, and software development
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </CardContent>
            </Card>

            <Card id="vouchers" className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center sm:text-left">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Exam Vouchers</CardTitle>
                <CardDescription>
                  Official certification vouchers for AWS, Azure, GCP, and more
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/vouchers">Get Vouchers</Link>
                </Button>
              </CardContent>
            </Card>

            <Card id="ai-agents" className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center sm:text-left">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  <Bot className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">AI Agent Design</CardTitle>
                <CardDescription>
                  Custom AI agents tailored to your business needs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/ai-agents">Design AI Agent</Link>
                </Button>
              </CardContent>
            </Card>

            <Card id="projects" className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center sm:text-left">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  <Wrench className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Project Support</CardTitle>
                <CardDescription>
                  End-to-end project development and documentation support
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/projects">Get Support</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied learners who transformed their careers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Have questions? We're here to help you succeed
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl">Send us a message</CardTitle>
                <CardDescription>
                  We'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {contactMessage && (
                    <Alert className={contactMessage.includes('successfully') ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                      <AlertDescription className={contactMessage.includes('successfully') ? 'text-green-800' : 'text-red-800'}>
                        {contactMessage}
                      </AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="How can we help you?"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="min-h-[120px]"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3"
                    disabled={contactLoading}
                  >
                    {contactLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </div>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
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