"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const faqs = [
  {
    category: "General",
    questions: [
      {
        question: "How long does a typical project take?",
        answer:
          "Project timelines vary based on complexity and scope. A simple MVP typically takes 6-10 weeks, while more complex applications can take 12-24 weeks. We provide detailed timeline estimates during our initial consultation and keep you updated throughout the development process.",
      },
      {
        question: "What is your development process?",
        answer:
          "We follow an agile development methodology with five key phases: Discovery (requirements gathering and planning), Design (UI/UX and architecture), Development (iterative coding with regular demos), Testing (QA and user acceptance), and Deployment (launch and training). You'll have visibility and input throughout each phase.",
      },
      {
        question: "Do you offer ongoing support after launch?",
        answer:
          "Yes! All projects include 3-6 months of post-launch support depending on the package. This covers bug fixes, minor updates, and technical assistance. We also offer extended maintenance contracts and dedicated support teams for ongoing development needs.",
      },
    ],
  },
  {
    category: "Pricing & Payments",
    questions: [
      {
        question: "What are your payment terms?",
        answer:
          "For fixed-price projects, we typically structure payments as: 30% upfront, 40% at mid-project milestone, and 30% upon completion. For dedicated teams and time & materials, we bill monthly. We're flexible and can discuss payment structures that work for your budget.",
      },
      {
        question: "Do you offer fixed-price projects?",
        answer:
          "Yes, we offer fixed-price contracts for projects with well-defined scope and requirements. This model works best for MVPs, specific features, or projects with clear deliverables. We'll provide a detailed proposal with fixed costs, timeline, and deliverables.",
      },
      {
        question: "What if the project scope changes?",
        answer:
          "Scope changes are common and we handle them professionally. For fixed-price projects, we'll provide a change request with updated timeline and costs. For time & materials projects, we simply adjust our focus. We always communicate changes clearly before proceeding.",
      },
    ],
  },
  {
    category: "Technical",
    questions: [
      {
        question: "What technologies do you specialize in?",
        answer:
          "We specialize in modern web technologies (React, Next.js, Node.js), mobile development (React Native, Flutter, native iOS/Android), cloud platforms (AWS, Azure, GCP), and AI/ML solutions (TensorFlow, OpenAI, custom models). We choose the best tech stack for your specific needs.",
      },
      {
        question: "Can you work with our existing codebase?",
        answer:
          "We frequently work with existing codebases, whether it's adding new features, refactoring legacy code, or migrating to modern technologies. We'll start with a thorough code audit to understand your current system and recommend the best path forward.",
      },
      {
        question: "How do you ensure code quality?",
        answer:
          "We maintain high code quality through code reviews, automated testing (unit, integration, and e2e tests), continuous integration/deployment pipelines, and adherence to industry best practices. All code is documented and follows clean code principles.",
      },
    ],
  },
  {
    category: "Security & Compliance",
    questions: [
      {
        question: "How do you handle data security?",
        answer:
          "Security is non-negotiable. We implement industry-standard security practices including encryption at rest and in transit, secure authentication (OAuth, JWT), regular security audits, and compliance with standards like GDPR, HIPAA, and SOC 2 as needed for your industry.",
      },
      {
        question: "Do you sign NDAs?",
        answer:
          "Yes, we're happy to sign NDAs and confidentiality agreements before discussing your project. We understand the importance of protecting your intellectual property and business ideas. We can also work with your legal team on custom agreements.",
      },
      {
        question: "Who owns the code and intellectual property?",
        answer:
          "You own all the code and intellectual property we create for your project. Upon final payment, we transfer complete ownership including source code, documentation, and all related assets. This is clearly stated in our contracts.",
      },
    ],
  },
  {
    category: "Collaboration",
    questions: [
      {
        question: "How do you communicate during the project?",
        answer:
          "We use your preferred communication tools (Slack, Teams, email) and provide regular updates through daily standups, weekly demos, and monthly progress reports. You'll have direct access to the development team and project manager throughout the engagement.",
      },
      {
        question: "Can you work with our in-house team?",
        answer:
          "Yes! We frequently collaborate with in-house teams, whether augmenting your existing developers, providing specialized expertise, or working alongside your team on specific features. We integrate seamlessly with your workflows and tools.",
      },
      {
        question: "What time zones do you work in?",
        answer:
          "We have teams across multiple time zones (Americas, Europe, Asia, MENA) and can align our working hours with yours. For most clients, we ensure at least 4-6 hours of overlap for real-time collaboration and maintain 24/5 coverage for urgent issues.",
      },
    ],
  },
]

export function FAQSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [openItems, setOpenItems] = useState<string[]>([])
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

  const toggleItem = (id: string) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <section id="faq" ref={sectionRef} className="min-h-screen bg-slate-950 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about working with TechSphere Solutions
          </p>
        </div>

        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div
              key={category.category}
              className={`transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.questions.map((faq, index) => {
                  const itemId = `${category.category}-${index}`
                  const isOpen = openItems.includes(itemId)

                  return (
                    <Card
                      key={itemId}
                      className="bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 transition-all duration-300 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full p-6 text-left flex items-start justify-between gap-4 group"
                      >
                        <span className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-cyan-400 flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                          <p className="text-zinc-400 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <Card
          className={`mt-16 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border-cyan-500/20 p-8 md:p-12 text-center transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <MessageCircle className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Still have questions?</h3>
          <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
            We're here to help! Schedule a free consultation or send us a message and we'll get back to you within 2
            hours.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white"
            onClick={() => {
              const element = document.querySelector("#contact")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            Contact Us
          </Button>
        </Card>
      </div>
    </section>
  )
}
