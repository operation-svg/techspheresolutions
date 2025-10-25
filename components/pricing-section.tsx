"use client"

import { useState, useEffect, useRef } from "react"
import { Check, ArrowRight, Zap, Building2, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const engagementModels = [
  {
    icon: Zap,
    name: "Fixed-Price Projects",
    description: "Perfect for well-defined projects with clear scope and deliverables",
    bestFor: "Startups, MVPs, specific features",
    pricing: "From $15,000",
    features: [
      "Clear scope and timeline",
      "Fixed budget, no surprises",
      "Milestone-based payments",
      "3 months post-launch support",
      "Source code ownership",
      "Documentation included",
    ],
    color: "cyan",
    popular: false,
  },
  {
    icon: Building2,
    name: "Dedicated Team",
    description: "Your own remote development team, fully integrated with your processes",
    bestFor: "Growing companies, ongoing development",
    pricing: "From $8,000/month per developer",
    features: [
      "Handpicked team members",
      "Full-time dedication",
      "Flexible team scaling",
      "Direct communication",
      "Your project management tools",
      "Monthly billing",
    ],
    color: "purple",
    popular: true,
  },
  {
    icon: Rocket,
    name: "Time & Materials",
    description: "Flexible approach for evolving projects with changing requirements",
    bestFor: "Complex projects, R&D, innovation",
    pricing: "$75-150/hour",
    features: [
      "Maximum flexibility",
      "Pay for actual work",
      "Easy scope adjustments",
      "Transparent time tracking",
      "Weekly/monthly billing",
      "No long-term commitment",
    ],
    color: "cyan",
    popular: false,
  },
]

const pricingTiers = [
  {
    name: "Starter",
    price: "$15,000 - $50,000",
    description: "Perfect for MVPs and small projects",
    features: [
      "Single platform (web or mobile)",
      "Up to 10 screens/pages",
      "Basic integrations",
      "Responsive design",
      "3 months support",
      "Source code delivery",
    ],
    timeline: "6-10 weeks",
    color: "cyan",
  },
  {
    name: "Professional",
    price: "$50,000 - $150,000",
    description: "For established businesses scaling up",
    features: [
      "Multi-platform (web + mobile)",
      "Advanced features & integrations",
      "Custom UI/UX design",
      "API development",
      "6 months support",
      "Performance optimization",
      "Security audit",
    ],
    timeline: "12-20 weeks",
    color: "purple",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$150,000+",
    description: "Complex systems for large organizations",
    features: [
      "Full-stack development",
      "AI/ML integration",
      "Microservices architecture",
      "DevOps & cloud infrastructure",
      "12 months support",
      "Dedicated team",
      "Priority support",
      "SLA guarantees",
    ],
    timeline: "20+ weeks",
    color: "cyan",
  },
]

export function PricingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<"models" | "tiers">("models")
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
    <section id="pricing" ref={sectionRef} className="min-h-screen bg-slate-950 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Transparent Pricing
          </h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            Choose the engagement model that fits your needs. No hidden costs, ever.
          </p>
        </div>

        <div
          className={`flex justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Button
            variant={activeTab === "models" ? "default" : "outline"}
            onClick={() => setActiveTab("models")}
            className={
              activeTab === "models"
                ? "bg-gradient-to-r from-cyan-500 to-purple-500"
                : "border-zinc-700 text-zinc-400 hover:text-white bg-transparent"
            }
          >
            Engagement Models
          </Button>
          <Button
            variant={activeTab === "tiers" ? "default" : "outline"}
            onClick={() => setActiveTab("tiers")}
            className={
              activeTab === "tiers"
                ? "bg-gradient-to-r from-cyan-500 to-purple-500"
                : "border-zinc-700 text-zinc-400 hover:text-white bg-transparent"
            }
          >
            Pricing Tiers
          </Button>
        </div>

        {activeTab === "models" && (
          <div className="grid md:grid-cols-3 gap-8">
            {engagementModels.map((model, index) => {
              const Icon = model.icon
              return (
                <Card
                  key={model.name}
                  className={`relative p-8 transition-all duration-700 hover:scale-105 ${
                    model.popular
                      ? "bg-gradient-to-b from-purple-500/20 to-zinc-900/50 border-purple-500"
                      : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                  } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  {model.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-semibold rounded-full">
                      Most Popular
                    </div>
                  )}

                  <div
                    className={`mb-6 inline-flex rounded-xl p-3 ${
                      model.color === "cyan" ? "bg-cyan-500/20" : "bg-purple-500/20"
                    }`}
                  >
                    <Icon className={`w-8 h-8 ${model.color === "cyan" ? "text-cyan-400" : "text-purple-400"}`} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{model.name}</h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed">{model.description}</p>

                  <div className="mb-6">
                    <div className="text-3xl font-bold text-white mb-2">{model.pricing}</div>
                    <p className="text-sm text-zinc-500">Best for: {model.bestFor}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {model.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                            model.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                          }`}
                        />
                        <span className="text-zinc-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      model.popular
                        ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                        : model.color === "cyan"
                          ? "bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                          : "bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30"
                    } group`}
                    onClick={() => {
                      const element = document.querySelector("#contact")
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              )
            })}
          </div>
        )}

        {activeTab === "tiers" && (
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card
                key={tier.name}
                className={`relative p-8 transition-all duration-700 hover:scale-105 ${
                  tier.popular
                    ? "bg-gradient-to-b from-purple-500/20 to-zinc-900/50 border-purple-500"
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-zinc-400 mb-4 leading-relaxed">{tier.description}</p>

                <div className="mb-6">
                  <div className="text-3xl font-bold text-white mb-2">{tier.price}</div>
                  <p className="text-sm text-zinc-500">Timeline: {tier.timeline}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          tier.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                        }`}
                      />
                      <span className="text-zinc-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    tier.popular
                      ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                      : tier.color === "cyan"
                        ? "bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30"
                  } group`}
                  onClick={() => {
                    const element = document.querySelector("#contact")
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" })
                    }
                  }}
                >
                  Get Free Estimate
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            ))}
          </div>
        )}

        <Card
          className={`mt-16 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border-cyan-500/20 p-8 md:p-12 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Not sure which option is right for you?</h3>
          <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
            Schedule a free consultation with our team. We'll discuss your project requirements and recommend the best
            approach for your budget and timeline.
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
          <p className="text-sm text-zinc-500 mt-4">Free consultation • No obligation • Response within 2 hours</p>
        </Card>
      </div>
    </section>
  )
}
