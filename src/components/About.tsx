'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Code, Database, Palette, Zap } from 'lucide-react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable, efficient, and scalable code following best practices.'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Full Stack',
      description: 'Expertise in both frontend and backend technologies for complete solutions.'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user experiences with modern design principles.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance',
      description: 'Optimizing applications for speed, efficiency, and excellent user experience.'
    }
  ]

  return (
    <section id="about" className="py-20 relative" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              About Me
            </h2>
            <div className={`w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
            }`}></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Passionate Developer with a Vision
              </h3>
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  I'm a dedicated full-stack developer with a passion for creating innovative digital solutions. 
                  With expertise in modern web technologies, I transform ideas into functional, beautiful applications.
                </p>
                <p>
                  My journey in development started with curiosity and has evolved into a commitment to excellence. 
                  I believe in continuous learning, clean code, and creating user experiences that make a difference.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
                  or sharing knowledge with the developer community.
                </p>
              </div>
              
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-white mb-4">What I Do</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div 
                      key={feature.title}
                      className={`p-4 bg-slate-800/50 rounded-lg backdrop-blur-sm transition-all duration-1000 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                      }`}
                      style={{ transitionDelay: `${500 + index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-purple-400">
                          {feature.icon}
                        </div>
                        <h5 className="text-white font-semibold">{feature.title}</h5>
                      </div>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className={`relative transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl"></div>
                
                {/* Main content area */}
                <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">YN</span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-lg">Your Name</h4>
                        <p className="text-purple-400">Full Stack Developer</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Experience</span>
                        <span className="text-white font-semibold">3+ Years</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Projects Completed</span>
                        <span className="text-white font-semibold">50+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Happy Clients</span>
                        <span className="text-white font-semibold">25+</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-600">
                      <h5 className="text-white font-semibold mb-3">Currently Learning</h5>
                      <div className="flex flex-wrap gap-2">
                        {['Next.js 14', 'TypeScript', 'AI/ML', 'Web3'].map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About