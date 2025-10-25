"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"

const techCategories = [
  {
    name: "Frontend",
    color: "cyan",
    technologies: [
      { name: "React", logo: "/react-logo.png" },
      { name: "Next.js", logo: "/nextjs-logo.png" },
      { name: "Vue.js", logo: "/vuejs-logo.png" },
      { name: "Angular", logo: "/angular-logo.png" },
      { name: "TypeScript", logo: "/typescript-logo.png" },
      { name: "Tailwind CSS", logo: "/tailwind-css-logo.png" },
    ],
  },
  {
    name: "Backend",
    color: "purple",
    technologies: [
      { name: "Node.js", logo: "/nodejs-logo.png" },
      { name: "Python", logo: "/python-logo.png" },
      { name: ".NET", logo: "/dotnet-logo.png" },
      { name: "Java", logo: "/java-logo.png" },
      { name: "Go", logo: "/generic-arrow-logo.png" },
      { name: "PHP", logo: "/php-logo.png" },
    ],
  },
  {
    name: "Mobile",
    color: "cyan",
    technologies: [
      { name: "React Native", logo: "/react-native-logo.png" },
      { name: "Flutter", logo: "/flutter-logo.png" },
      { name: "Swift", logo: "/swift-logo.png" },
      { name: "Kotlin", logo: "/kotlin-logo.png" },
      { name: "Ionic", logo: "/ionic-logo.jpg" },
      { name: "Xamarin", logo: "/xamarin-logo.jpg" },
    ],
  },
  {
    name: "Cloud & DevOps",
    color: "purple",
    technologies: [
      { name: "AWS", logo: "/aws-logo.png" },
      { name: "Azure", logo: "/azure-logo.png" },
      { name: "Google Cloud", logo: "/images/partners/google-cloud-logo.png" },
      { name: "Docker", logo: "/docker-logo.png" },
      { name: "Kubernetes", logo: "/kubernetes-logo.png" },
      { name: "Vercel", logo: "/vercel-logo.png" },
    ],
  },
  {
    name: "Databases",
    color: "cyan",
    technologies: [
      { name: "PostgreSQL", logo: "/postgresql-logo.png" },
      { name: "MongoDB", logo: "/mongodb-logo.png" },
      { name: "Redis", logo: "/redis-logo.png" },
      { name: "MySQL", logo: "/images/mysql.png" },
      { name: "Supabase", logo: "/supabase-logo.png" },
      { name: "Firebase", logo: "/firebase-logo.png" },
    ],
  },
  {
    name: "AI & Machine Learning",
    color: "purple",
    technologies: [
      { name: "TensorFlow", logo: "/tensorflow-logo.png" },
      { name: "PyTorch", logo: "/pytorch-logo.png" },
      { name: "OpenAI", logo: "/openai-logo-inspired-abstract.png" },
      { name: "Anthropic", logo: "/anthropic-logo-abstract.png" },
      { name: "Hugging Face", logo: "/hugging-face-logo.png" },
      { name: "LangChain", logo: "/langchain-logo.png" },
    ],
  },
]

const certifications = [
  {
    name: "AWS Partner",
    description: "Advanced Consulting Partner",
    logo: "/aws-partner-badge.png",
  },
  {
    name: "Microsoft Partner",
    description: "Gold Cloud Platform",
    logo: "/microsoft-partner-badge.jpg",
  },
  {
    name: "Google Cloud Partner",
    description: "Premier Partner",
    logo: "/google-cloud-partner-badge.jpg",
  },
  {
    name: "ISO 27001",
    description: "Information Security",
    logo: "/iso-27001-badge.png",
  },
  {
    name: "SOC 2 Type II",
    description: "Security Compliance",
    logo: "/soc-2-badge.png",
  },
  {
    name: "Clutch Top Developer",
    description: "5-Star Rated",
    logo: "/clutch-badge.jpg",
  },
]

export function TechStackSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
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

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Our Technology Stack
          </h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            We work with cutting-edge technologies to build scalable, secure, and high-performance solutions
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {techCategories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === index
                  ? category.color === "cyan"
                    ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-white"
                    : "bg-gradient-to-r from-purple-500 to-purple-600 text-white"
                  : "bg-zinc-900/50 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div
          className={`mb-16 transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Card className="bg-zinc-900/50 border-zinc-800 p-8 md:p-12">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">{techCategories[activeCategory].name}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
              {techCategories[activeCategory].technologies.map((tech, index) => (
                <div
                  key={tech.name}
                  className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-500 hover:scale-110 ${
                    techCategories[activeCategory].color === "cyan" ? "hover:bg-cyan-500/10" : "hover:bg-purple-500/10"
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="w-16 h-16 flex items-center justify-center bg-zinc-800 rounded-lg">
                    <img src={tech.logo || "/placeholder.svg"} alt={tech.name} className="w-12 h-12 object-contain" />
                  </div>
                  <span className="text-sm text-zinc-300 text-center font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Certifications & Partnerships</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={cert.name}
                className="bg-zinc-900/50 border-zinc-800 hover:border-cyan-500/50 p-6 text-center transition-all duration-300 hover:scale-105"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-zinc-800 rounded-lg">
                  <img src={cert.logo || "/placeholder.svg"} alt={cert.name} className="w-16 h-16 object-contain" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">{cert.name}</h4>
                <p className="text-xs text-zinc-400">{cert.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card
          className={`mt-16 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border-cyan-500/20 p-8 md:p-12 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Don't see the technology you need?</h3>
          <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
            We're constantly expanding our expertise. If you have a specific technology requirement, let's discuss how
            we can help.
          </p>
        </Card>
      </div>
    </section>
  )
}
