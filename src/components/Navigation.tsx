'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
            <span className="text-lg sm:text-xl font-bold">NEXTUS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <Link href="/courses" className="text-gray-600 hover:text-gray-900 transition text-sm lg:text-base">Courses</Link>
            <Link href="/vouchers" className="text-gray-600 hover:text-gray-900 transition text-sm lg:text-base">Vouchers</Link>
            <Link href="/ai-agents" className="text-gray-600 hover:text-gray-900 transition text-sm lg:text-base">AI Agents</Link>
            <Link href="/projects" className="text-gray-600 hover:text-gray-900 transition text-sm lg:text-base">Projects</Link>
            <Link href="#contact" className="text-gray-600 hover:text-gray-900 transition text-sm lg:text-base">Contact</Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-2 sm:space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/register">Sign Up</Link>
            </Button>
          </div>

          {/* Mobile Hamburger Menu */}
          <div className="md:hidden flex items-center space-x-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="p-2"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/courses" 
                className="text-gray-600 hover:text-gray-900 transition text-base py-2"
                onClick={() => setIsOpen(false)}
              >
                Courses
              </Link>
              <Link 
                href="/vouchers" 
                className="text-gray-600 hover:text-gray-900 transition text-base py-2"
                onClick={() => setIsOpen(false)}
              >
                Vouchers
              </Link>
              <Link 
                href="/ai-agents" 
                className="text-gray-600 hover:text-gray-900 transition text-base py-2"
                onClick={() => setIsOpen(false)}
              >
                AI Agents
              </Link>
              <Link 
                href="/projects" 
                className="text-gray-600 hover:text-gray-900 transition text-base py-2"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
              <Link 
                href="#contact" 
                className="text-gray-600 hover:text-gray-900 transition text-base py-2"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-4 border-t">
                <Button size="sm" className="w-full mb-2" asChild>
                  <Link href="/register" onClick={() => setIsOpen(false)}>Sign Up</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}