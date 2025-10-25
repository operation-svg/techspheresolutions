"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight, TrendingUp, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const caseStudies = [
  {
    id: 1,
    slug: "hiro-health",
    client: "HiRO Health",
    industry: "Healthcare",
    logo: "/hiro-health-logo.jpg",
    challenge:
      "Healthcare records were fragmented across multiple systems, making it difficult for doctors to access patient history and for patients to manage their health data.",
    solution:
      "Built a unified cloud platform with AI-powered search, real-time synchronization, and mobile apps for both patients and healthcare providers. Implemented end-to-end encryption and HIPAA compliance.",
    results: [
      { metric: "100,000+", label: "Patients Served" },
      { metric: "40%", label: "Faster Diagnosis" },
      { metric: "60%", label: "Reduced Admin Time" },
      { metric: "First", label: "In MENA Region" },
    ],
    techStack: ["React Native", "Node.js", "AWS", "PostgreSQL", "AI/ML"],
    testimonial: {
      quote:
        "TechSphere transformed our vision into reality. The platform has revolutionized how we deliver healthcare in the region.",
      author: "Dr. Sarah Ahmed",
      role: "Chief Medical Officer, HiRO Health",
      image: "/professional-woman-doctor.png",
    },
    timeline: "16 weeks",
    color: "cyan",
  },
  {
    id: 2,
    slug: "fintech-pro",
    client: "FinTech Pro",
    industry: "Financial Services",
    logo: "/fintech-pro-logo.jpg",
    challenge:
      "Traditional banking systems were slow and couldn't handle real-time transactions. Customers demanded instant transfers and AI-powered financial insights.",
    solution:
      "Developed a modern digital banking platform with real-time transaction processing, AI-powered spending analytics, and seamless integration with existing banking infrastructure.",
    results: [
      { metric: "$2M+", label: "Daily Transactions" },
      { metric: "300%", label: "User Growth" },
      { metric: "99.99%", label: "Uptime" },
      { metric: "<100ms", label: "Response Time" },
    ],
    techStack: ["Next.js", "Python", "Redis", "Kubernetes", "TensorFlow"],
    testimonial: {
      quote:
        "The platform exceeded our expectations. TechSphere delivered on time and the results speak for themselves.",
      author: "Michael Chen",
      role: "CTO, FinTech Pro",
      image: "/professional-asian-executive.png",
    },
    timeline: "20 weeks",
    color: "purple",
  },
  {
    id: 3,
    slug: "edulearn",
    client: "EduLearn",
    industry: "Education Technology",
    logo: "/edulearn-logo.png",
    challenge:
      "Remote learning platforms lacked engagement and personalization. Students struggled with one-size-fits-all content and teachers needed better tools to track progress.",
    solution:
      "Created an interactive learning management system with AI-powered personalized learning paths, live video classes, gamification, and comprehensive analytics for educators.",
    results: [
      { metric: "500,000+", label: "Active Students" },
      { metric: "85%", label: "Completion Rate" },
      { metric: "45%", label: "Grade Improvement" },
      { metric: "4.8/5", label: "User Rating" },
    ],
    techStack: ["React", "WebRTC", "MongoDB", "AWS", "OpenAI"],
    testimonial: {
      quote:
        "Our students are more engaged than ever. The AI-powered personalization has been a game-changer for learning outcomes.",
      author: "Jennifer Martinez",
      role: "Head of Product, EduLearn",
      image: "/professional-woman-educator.jpg",
    },
    timeline: "18 weeks",
    color: "cyan",
  },
]

export function CaseStudiesSection() {
  const [selectedCase, setSelectedCase] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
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

  const currentCase = caseStudies[selectedCase]

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">Success Stories</h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            Real results from real clients. See how we've helped businesses transform and grow.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {caseStudies.map((study, index) => (
            <Card
              key={study.id}
              onClick={() => setSelectedCase(index)}
              className={`cursor-pointer p-6 transition-all duration-300 ${
                selectedCase === index
                  ? study.color === "cyan"
                    ? "bg-cyan-500/20 border-cyan-500"
                    : "bg-purple-500/20 border-purple-500"
                  : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
              } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">
                <img
                  src={study.logo || "/placeholder.svg"}
                  alt={`${study.client} logo`}
                  className="h-12 object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{study.client}</h3>
              <p className="text-sm text-zinc-400 mb-4">{study.industry}</p>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span className="text-zinc-400">{study.timeline}</span>
              </div>
            </Card>
          ))}
        </div>

        <Card
          className={`bg-zinc-900/50 border-zinc-800 p-8 md:p-12 transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                    currentCase.color === "cyan" ? "bg-cyan-500/20 text-cyan-400" : "bg-purple-500/20 text-purple-400"
                  }`}
                >
                  {currentCase.industry}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{currentCase.client}</h3>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-red-400" />
                  Challenge
                </h4>
                <p className="text-zinc-400 leading-relaxed">{currentCase.challenge}</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Solution
                </h4>
                <p className="text-zinc-400 leading-relaxed">{currentCase.solution}</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {currentCase.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Results</h4>
                <div className="grid grid-cols-2 gap-4">
                  {currentCase.results.map((result, index) => (
                    <Card
                      key={index}
                      className={`p-4 text-center ${
                        currentCase.color === "cyan"
                          ? "bg-cyan-500/10 border-cyan-500/30"
                          : "bg-purple-500/10 border-purple-500/30"
                      }`}
                    >
                      <div
                        className={`text-2xl md:text-3xl font-bold mb-1 ${
                          currentCase.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                        }`}
                      >
                        {result.metric}
                      </div>
                      <div className="text-sm text-zinc-400">{result.label}</div>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className="bg-zinc-800/50 border-zinc-700 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={currentCase.testimonial.image || "/placeholder.svg"}
                    alt={currentCase.testimonial.author}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-white font-semibold">{currentCase.testimonial.author}</p>
                    <p className="text-sm text-zinc-400">{currentCase.testimonial.role}</p>
                  </div>
                </div>
                <p className="text-zinc-300 italic leading-relaxed">"{currentCase.testimonial.quote}"</p>
              </Card>

              <Link href={`/case-studies/${currentCase.slug}`}>
                <Button
                  size="lg"
                  className={`w-full ${
                    currentCase.color === "cyan"
                      ? "bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700"
                      : "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                  } text-white group`}
                >
                  View Full Case Study
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        
      </div>
    </section>
  )
}
