'use client'

import React from 'react'
import { Heart, ArrowUp, Code2 } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900/80 backdrop-blur-sm border-t border-slate-800 relative">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
      <div className="container mx-auto py-6 flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Code2 size={18} />
          <span>Built with Next.js, Tailwind CSS, and ❤️</span>
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-sm">
          <Heart size={14} className="text-pink-500" />
          <span>&copy; {currentYear} Your Name. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer