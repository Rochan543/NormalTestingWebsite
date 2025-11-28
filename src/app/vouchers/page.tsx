'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Award, Clock, Search, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import WhatsAppWidget from '@/components/WhatsAppWidget'

interface Voucher {
  id: string
  platform: string
  price: number
  expiryDate: string
  description?: string
  imageURL?: string
  createdAt: string
}

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [filteredVouchers, setFilteredVouchers] = useState<Voucher[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const [loading, setLoading] = useState(true)

  const platforms = [
    { id: 'all', name: 'All Platforms' },
    { id: 'aws', name: 'Amazon Web Services' },
    { id: 'azure', name: 'Microsoft Azure' },
    { id: 'gcp', name: 'Google Cloud Platform' },
    { id: 'cisco', name: 'Cisco' },
    { id: 'compTIA', name: 'CompTIA' },
    { id: 'pmi', name: 'PMI' },
    { id: 'isc2', name: 'ISC²' }
  ]

  useEffect(() => {
    fetchVouchers()
  }, [])

  useEffect(() => {
    filterVouchers()
  }, [vouchers, searchTerm, selectedPlatform])

  const fetchVouchers = async () => {
    try {
      const response = await fetch('/api/vouchers')
      const data = await response.json()
      
      // Mock data for demonstration
      const mockVouchers: Voucher[] = [
        {
          id: '1',
          platform: 'AWS',
          price: 100,
          expiryDate: '2024-12-31',
          description: 'AWS Certified Cloud Practitioner (CLF-C01) exam voucher. Valid for one exam attempt.',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          platform: 'AWS',
          price: 300,
          expiryDate: '2024-12-31',
          description: 'AWS Certified Solutions Architect Associate (SAA-C03) exam voucher. Includes practice exam.',
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          platform: 'Azure',
          price: 165,
          expiryDate: '2024-12-31',
          description: 'Microsoft Azure Fundamentals (AZ-900) exam voucher. Perfect for beginners.',
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          platform: 'Azure',
          price: 265,
          expiryDate: '2024-12-31',
          description: 'Azure Administrator Associate (AZ-104) exam voucher. Advanced level certification.',
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          platform: 'GCP',
          price: 200,
          expiryDate: '2024-12-31',
          description: 'Google Cloud Digital Leader certification exam voucher. Entry-level cloud certification.',
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          platform: 'CompTIA',
          price: 392,
          expiryDate: '2024-12-31',
          description: 'CompTIA A+ Core Series (220-1101, 220-1102) exam voucher bundle. Includes both exams.',
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          platform: 'Cisco',
          price: 300,
          expiryDate: '2024-12-31',
          description: 'CCNA 200-301 exam voucher. Cisco Certified Network Associate certification.',
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          platform: 'PMI',
          price: 410,
          expiryDate: '2024-12-31',
          description: 'PMP certification exam voucher. Project Management Professional certification.',
          createdAt: new Date().toISOString()
        }
      ]
      
      setVouchers(data.vouchers || mockVouchers)
    } catch (error) {
      console.error('Error fetching vouchers:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterVouchers = () => {
    let filtered = vouchers

    if (searchTerm) {
      filtered = filtered.filter(voucher =>
        voucher.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
        voucher.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedPlatform !== 'all') {
      filtered = filtered.filter(voucher =>
        voucher.platform.toLowerCase() === selectedPlatform.toLowerCase()
      )
    }

    setFilteredVouchers(filtered)
  }

  const handleBuyVoucher = async (voucherId: string) => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login to purchase vouchers')
      return
    }
    
    alert('Payment functionality would be implemented here')
  }

  const getPlatformColor = (platform: string) => {
    const colors: { [key: string]: string } = {
      'AWS': 'bg-orange-500',
      'Azure': 'bg-blue-500',
      'GCP': 'bg-red-500',
      'CompTIA': 'bg-green-500',
      'Cisco': 'bg-blue-600',
      'PMI': 'bg-purple-500',
      'ISC²': 'bg-gray-700'
    }
    return colors[platform] || 'bg-gray-500'
  }

  const isExpiringSoon = (expiryDate: string) => {
    const expiry = new Date(expiryDate)
    const now = new Date()
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 30
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading vouchers...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12 sm:py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Certification Exam Vouchers
          </h1>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto">
            Official exam vouchers for leading cloud platforms and IT certifications
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Official Vouchers</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Guaranteed Valid</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-2 w-full sm:w-auto justify-center">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Instant Delivery</span>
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
                placeholder="Search vouchers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm sm:text-base"
              />
            </div>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base w-full lg:w-auto"
            >
              {platforms.map((platform) => (
                <option key={platform.id} value={platform.id}>
                  {platform.name}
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
            Showing <span className="font-semibold">{filteredVouchers.length}</span> vouchers
          </p>
        </div>
      </section>

      {/* Vouchers Grid */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          {filteredVouchers.length === 0 ? (
            <div className="text-center py-12">
              <Award className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">No vouchers found</h3>
              <p className="text-gray-500 text-sm sm:text-base">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredVouchers.map((voucher) => (
                <Card key={voucher.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                  <div className={`aspect-video ${getPlatformColor(voucher.platform)} flex items-center justify-center relative`}>
                    <Award className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                    <Badge className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white text-gray-900 text-xs sm:text-sm">
                      {voucher.platform}
                    </Badge>
                    {isExpiringSoon(voucher.expiryDate) && (
                      <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-red-500 text-white flex items-center gap-1 text-xs">
                        <AlertCircle className="w-3 h-3" />
                        <span className="hidden sm:inline">Expiring Soon</span>
                        <span className="sm:hidden">Soon</span>
                      </Badge>
                    )}
                  </div>
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="text-base sm:text-lg">
                      {voucher.platform} Certification Voucher
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-sm sm:text-base">
                      {voucher.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">Valid until {new Date(voucher.expiryDate).toLocaleDateString()}</span>
                          <span className="sm:hidden">Valid {new Date(voucher.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl sm:text-2xl font-bold text-gray-900">${voucher.price}</span>
                        </div>
                        <Button 
                          onClick={() => handleBuyVoucher(voucher.id)}
                          className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-sm sm:text-base px-3 sm:px-4 py-2"
                        >
                          Buy Now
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

      {/* Info Section */}
      <section className="py-12 sm:py-16 px-4 bg-blue-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">Why Choose Our Exam Vouchers?</h2>
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">100% Authentic</h3>
                <p className="text-gray-600 text-sm sm:text-base">All vouchers are sourced directly from certification providers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">Instant Delivery</h3>
                <p className="text-gray-600 text-sm sm:text-base">Receive your voucher code immediately after purchase</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">Best Price Guarantee</h3>
                <p className="text-gray-600 text-sm sm:text-base">Competitive pricing with no hidden fees</p>
              </div>
            </div>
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