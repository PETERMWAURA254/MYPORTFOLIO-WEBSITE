'use client'

import React, { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects',
      dropdown: [
        { label: 'Web Apps', href: '#web-apps' },
        { label: 'Mobile Apps', href: '#mobile-apps' },
        { label: 'Data Science', href: '#data-science' }
      ]
    },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  // Dropdown state for desktop
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="h-8 w-8 text-purple-400" />
            <span className="text-xl font-bold text-white">Portfolio</span>
          </div>

          {/* Desktop Navigation with Dropdown */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.dropdown && setDropdownOpen(item.label)}
                onMouseLeave={() => item.dropdown && setDropdownOpen(null)}
              >
                <button
                  onClick={e => {
                    if (item.dropdown) {
                      e.preventDefault();
                      setDropdownOpen(dropdownOpen === item.label ? null : item.label);
                    } else {
                      scrollToSection(item.href);
                    }
                  }}
                  className={`text-gray-200 font-medium hover:text-white hover:bg-purple-600/80 transition-all duration-200 px-4 py-2 rounded-lg focus:outline-none ${item.dropdown ? 'cursor-pointer' : ''}`}
                  aria-haspopup={!!item.dropdown}
                  aria-expanded={dropdownOpen === item.label}
                  style={{ boxShadow: dropdownOpen === item.label ? '0 2px 8px 0 #7c3aed33' : undefined }}
                >
                  {item.label}
                  {item.dropdown && (
                    <span className="ml-2 inline-block align-middle text-purple-300">▼</span>
                  )}
                </button>
                {item.dropdown && (
                  <div
                    className={`absolute left-0 mt-2 w-48 bg-slate-900 border border-purple-700/40 rounded-xl shadow-2xl z-50 transition-all duration-200 ${dropdownOpen === item.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                  >
                    {item.dropdown.map((drop) => (
                      <button
                        key={drop.label}
                        onClick={() => {
                          scrollToSection(drop.href);
                          setDropdownOpen(null);
                        }}
                        className="block w-full text-left px-5 py-2 text-gray-200 hover:bg-purple-600/80 hover:text-white transition-all duration-200 rounded-lg"
                        style={{ fontWeight: 500, letterSpacing: '0.01em' }}
                      >
                        {drop.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-purple-400 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header