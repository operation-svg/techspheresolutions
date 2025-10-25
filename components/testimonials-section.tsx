"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, HealthTech Innovations",
    company: "HealthTech Innovations",
    image: "/professional-woman-ceo.png",
    content:
      "TechSphere Solutions transformed our healthcare platform beyond expectations. Their expertise in AI integration and user experience design helped us achieve a 300% increase in user engagement.",
    rating: 5,
    project: "HiRO Health Platform",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO, FinanceFlow",
    company: "FinanceFlow",
    image: "/professional-asian-man-cto.jpg",
    content:
      "Working with TechSphere was a game-changer for our fintech startup. They delivered a secure, scalable solution that exceeded our requirements and launched ahead of schedule.",
    rating: 5,
    project: "FinTech Pro Application",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Founder, EduVerse",
    company: "EduVerse",
    image: "/professional-woman-founder.png",
    content:
      "The team at TechSphere brought our vision for online education to life. Their innovative approach and attention to detail resulted in a platform that students and teachers love.",
    rating: 5,
    project: "EduLearn Platform",
  },
  {
    id: 4,
    name: "David Park",
    role: "VP of Technology, RetailNext",
    company: "RetailNext",
    image: "/professional-man-vp-technology.jpg",
    content:
      "TechSphere Solutions delivered an exceptional e-commerce platform with AR capabilities. Their technical expertise and project management skills are truly world-class.",
    rating: 5,
    project: "SmartRetail Platform",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("testimonials-section")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const nextTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section
      id="testimonials-section"
      className="relative py-24 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Client <span className="text-cyan-400">Testimonials</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Hear what our clients say about their experience working with us
          </p>
        </div>

        {/* Testimonial Card */}
        <div
          className={`max-w-5xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-slate-700/50 shadow-2xl">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 bg-cyan-500 rounded-full p-4 shadow-lg">
              <Quote className="w-8 h-8 text-white" />
            </div>

            {/* Content */}
            <div
              className={`transition-all duration-500 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6 mt-4">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-slate-200 text-lg md:text-xl leading-relaxed mb-8">{currentTestimonial.content}</p>

              {/* Project Tag */}
              <div className="inline-block bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-8">
                <span className="text-cyan-400 text-sm font-medium">Project: {currentTestimonial.project}</span>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.image || "/placeholder.svg"}
                  alt={currentTestimonial.name}
                  className="w-16 h-16 rounded-full border-2 border-cyan-500/50"
                />
                <div>
                  <h4 className="text-white font-semibold text-lg">{currentTestimonial.name}</h4>
                  <p className="text-slate-400">{currentTestimonial.role}</p>
                  <p className="text-cyan-400 text-sm">{currentTestimonial.company}</p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-slate-700/50">
              <button
                onClick={prevTestimonial}
                disabled={isAnimating}
                className="flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              {/* Indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true)
                        setCurrentIndex(index)
                        setTimeout(() => setIsAnimating(false), 500)
                      }
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-cyan-400 w-8" : "bg-slate-600 hover:bg-slate-500"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                disabled={isAnimating}
                className="flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {[
            { label: "Happy Clients", value: "200+" },
            { label: "Success Rate", value: "98%" },
            { label: "Projects Delivered", value: "250+" },
            { label: "Countries Served", value: "50+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/30"
            >
              <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
