"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "HiRO Health",
    subtitle: "Healthcare Management Platform",
    description:
      "A revolutionary health recording system that connects doctors with patients and saves health records in one place. This innovative platform is the first of its kind in the MENA region.",
    details:
      "With HiRO, patients can receive information from their doctors, access their prescriptions, and complete their medical data instantly at any time. The platform has helped save the lives of over 100,000 patients worldwide.",
    image: "/modern-healthcare-app-dashboard-on-laptop-and-mobi.jpg",
    tags: ["Healthcare", "Mobile App", "Web Platform"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "FinTech Pro",
    subtitle: "Digital Banking Solution",
    description:
      "A comprehensive digital banking platform that revolutionizes how users manage their finances. Built with cutting-edge security and seamless user experience.",
    details:
      "FinTech Pro enables users to perform transactions, track expenses, and manage investments all in one place. With AI-powered insights and real-time analytics, users make smarter financial decisions.",
    image: "/modern-fintech-banking-app-interface-on-devices.jpg",
    tags: ["FinTech", "AI", "Security"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    title: "EduLearn",
    subtitle: "E-Learning Platform",
    description:
      "An interactive learning management system that brings education to life. Connecting students, teachers, and content in an engaging digital environment.",
    details:
      "EduLearn features live classes, interactive assignments, progress tracking, and AI-powered personalized learning paths. Over 50,000 students have improved their grades using our platform.",
    image: "/modern-e-learning-platform-on-tablet-and-laptop.jpg",
    tags: ["Education", "AI", "Video Streaming"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    title: "SmartRetail",
    subtitle: "E-Commerce Innovation",
    description:
      "Next-generation e-commerce platform with AR try-on features and AI-powered recommendations. Transforming online shopping into an immersive experience.",
    details:
      "SmartRetail combines augmented reality, machine learning, and seamless checkout to create the future of online shopping. Merchants see 40% higher conversion rates with our platform.",
    image: "/modern-e-commerce-app-with-ar-features-on-smartpho.jpg",
    tags: ["E-Commerce", "AR", "AI"],
    color: "from-orange-500 to-red-500",
  },
]

export function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState<"left" | "right">("right")

  const currentProject = projects[currentIndex]

  const handleNext = () => {
    if (isAnimating) return
    setDirection("right")
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePrevious = () => {
    if (isAnimating) return
    setDirection("left")
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 500)
      return () => clearTimeout(timer)
    }
  }, [isAnimating])

  return (
    <section id="projects" className="relative py-20 bg-gradient-to-b from-gray-950 to-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Projects</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our portfolio of successful digital transformations
          </p>
        </div>

        {/* Project Carousel */}
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Project Image */}
            <div
              className={`relative transition-all duration-500 ${
                isAnimating
                  ? direction === "right"
                    ? "opacity-0 -translate-x-10"
                    : "opacity-0 translate-x-10"
                  : "opacity-100 translate-x-0"
              }`}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={currentProject.image || "/placeholder.svg"}
                  alt={currentProject.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-tr ${currentProject.color} opacity-20`} />
              </div>

              {/* Project Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gray-800/50 backdrop-blur-sm text-cyan-400 text-sm rounded-full border border-cyan-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div
              className={`transition-all duration-500 ${
                isAnimating
                  ? direction === "right"
                    ? "opacity-0 translate-x-10"
                    : "opacity-0 -translate-x-10"
                  : "opacity-100 translate-x-0"
              }`}
            >
              <div className="space-y-6">
                {/* Project Title */}
                <div>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{currentProject.title}</h3>
                  <p className="text-cyan-400 text-xl font-medium">{currentProject.subtitle}</p>
                </div>

                {/* Project Description */}
                <div className="space-y-4">
                  <p className="text-gray-300 text-lg leading-relaxed">{currentProject.description}</p>
                  <p className="text-gray-400 leading-relaxed">{currentProject.details}</p>
                </div>

                {/* CTA and Navigation */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white group"
                  >
                    View Case Study
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  {/* Navigation Buttons */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handlePrevious}
                      disabled={isAnimating}
                      className="border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-500 text-cyan-400 disabled:opacity-50 bg-transparent"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <span className="text-gray-400 text-sm px-2">
                      {currentIndex + 1} / {projects.length}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleNext}
                      disabled={isAnimating}
                      className="border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-500 text-cyan-400 disabled:opacity-50 bg-transparent"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Project Indicators */}
                <div className="flex gap-2 pt-4">
                  {projects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        if (!isAnimating && index !== currentIndex) {
                          setDirection(index > currentIndex ? "right" : "left")
                          setIsAnimating(true)
                          setCurrentIndex(index)
                        }
                      }}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-12 bg-gradient-to-r from-cyan-500 to-blue-500"
                          : "w-8 bg-gray-700 hover:bg-gray-600"
                      }`}
                      aria-label={`Go to project ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
