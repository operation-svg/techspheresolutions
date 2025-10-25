"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Smartphone, Brain, Cloud, Shield, Palette, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Build lightning-fast, scalable web applications with React, Next.js, and modern frameworks.",
    deliverables: [
      "Custom web apps & SaaS platforms",
      "E-commerce solutions",
      "Progressive Web Apps (PWAs)",
      "API development & integrations",
    ],
    timeline: "8-16 weeks",
    color: "cyan",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile solutions that users love on iOS and Android.",
    deliverables: [
      "React Native & Flutter apps",
      "Native iOS & Android",
      "App Store optimization",
      "Push notifications & analytics",
    ],
    timeline: "10-20 weeks",
    color: "purple",
  },
  {
    icon: Brain,
    title: "AI Solutions",
    description: "Intelligent systems powered by machine learning and cutting-edge AI technology.",
    deliverables: [
      "ChatGPT & LLM integrations",
      "Computer vision & NLP",
      "Predictive analytics",
      "AI-powered automation",
    ],
    timeline: "12-24 weeks",
    color: "cyan",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure and automated deployment pipelines for reliability.",
    deliverables: ["AWS, Azure, GCP setup", "CI/CD pipelines", "Container orchestration", "Performance monitoring"],
    timeline: "4-8 weeks",
    color: "purple",
  },
  {
    icon: Palette,
    title: "UX/UI Design",
    description: "Beautiful, intuitive interfaces that delight users and drive engagement.",
    deliverables: ["User research & testing", "Wireframes & prototypes", "Design systems", "Responsive design"],
    timeline: "6-12 weeks",
    color: "cyan",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets and data.",
    deliverables: ["Security audits", "Penetration testing", "Compliance (SOC 2, GDPR)", "Incident response"],
    timeline: "4-12 weeks",
    color: "purple",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [expandedService, setExpandedService] = useState<number | null>(null)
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
    <section id="services" ref={sectionRef} className="min-h-screen bg-slate-950 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">Our Services</h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            Comprehensive technology solutions designed to transform your business and accelerate growth
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            const isExpanded = expandedService === index
            const colorClass = service.color === "cyan" ? "cyan" : "purple"

            return (
              <div
                key={service.title}
                className={`group rounded-2xl border ${
                  colorClass === "cyan"
                    ? "border-cyan-500/20 hover:border-cyan-500/50"
                    : "border-purple-500/20 hover:border-purple-500/50"
                } bg-zinc-900/50 p-8 backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:bg-zinc-900/80 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div
                  className={`mb-6 inline-flex rounded-xl ${
                    colorClass === "cyan"
                      ? "bg-cyan-500/10 group-hover:bg-cyan-500/20"
                      : "bg-purple-500/10 group-hover:bg-purple-500/20"
                  } p-4 transition-all duration-300`}
                >
                  <Icon
                    className={`h-8 w-8 ${
                      colorClass === "cyan" ? "text-cyan-400" : "text-purple-400"
                    } transition-transform duration-300 group-hover:scale-110`}
                  />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">{service.title}</h3>
                <p className="text-pretty leading-relaxed text-zinc-400 mb-4">{service.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`${colorClass === "cyan" ? "text-cyan-400" : "text-purple-400"} font-medium`}>
                      Timeline:
                    </span>
                    <span className="text-zinc-400">{service.timeline}</span>
                  </div>

                  {isExpanded && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p
                        className={`text-sm font-medium ${colorClass === "cyan" ? "text-cyan-400" : "text-purple-400"}`}
                      >
                        What's included:
                      </p>
                      <ul className="space-y-1">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                            <span className={`${colorClass === "cyan" ? "text-cyan-400" : "text-purple-400"} mt-1`}>
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedService(isExpanded ? null : index)}
                  className={`w-full ${
                    colorClass === "cyan"
                      ? "text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                      : "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                  } group/btn`}
                >
                  {isExpanded ? "Show Less" : "Learn More"}
                  <ArrowRight
                    className={`ml-2 h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : "group-hover/btn:translate-x-1"}`}
                  />
                </Button>
              </div>
            )
          })}
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border border-cyan-500/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Not sure which service you need?</h3>
            <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
              Schedule a free consultation with our experts. We'll analyze your needs and recommend the best solution
              for your business.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white group"
              onClick={() => {
                const element = document.querySelector("#contact")
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
