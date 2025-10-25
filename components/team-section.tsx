"use client"

import { useState, useEffect, useRef } from "react"
import { Linkedin, Twitter, Mail } from "lucide-react"
import { Card } from "@/components/ui/card"

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Co-Founder",
    bio: "15+ years leading tech companies. Former VP at Microsoft. Passionate about using technology to solve real-world problems.",
    image: "/team-sarah-johnson.jpg",
    linkedin: "#",
    twitter: "#",
    email: "sarah@techsphere.com",
    color: "cyan",
  },
  {
    name: "Michael Chen",
    role: "CTO & Co-Founder",
    bio: "Former Principal Engineer at Google. Expert in distributed systems and cloud architecture. Built systems serving 100M+ users.",
    image: "/team-michael-chen.jpg",
    linkedin: "#",
    twitter: "#",
    email: "michael@techsphere.com",
    color: "purple",
  },
  {
    name: "Dr. Sarah Ahmed",
    role: "Head of AI & Machine Learning",
    bio: "PhD in Computer Science from MIT. Published researcher in AI/ML. Leading our AI innovation initiatives.",
    image: "/professional-woman-doctor.png",
    linkedin: "#",
    twitter: "#",
    email: "ahmed@techsphere.com",
    color: "cyan",
  },
  {
    name: "David Thompson",
    role: "VP of Engineering",
    bio: "20+ years building scalable systems. Led engineering teams at Amazon and Uber. Agile methodology expert.",
    image: "/team-member-david.jpg",
    linkedin: "#",
    twitter: "#",
    email: "david@techsphere.com",
    color: "purple",
  },
   
]

const companyValues = [
  {
    title: "Global Team, Local Impact",
    description:
      "With offices in New York, London, Dubai, and Singapore, we combine global expertise with local market knowledge.",
  },
  {
    title: "Diversity & Inclusion",
    description:
      "Our team represents 30+ nationalities and speaks 25+ languages. Diversity drives innovation and better solutions.",
  },
  {
    title: "Continuous Learning",
    description:
      "We invest heavily in our team's growth with training budgets, conference attendance, and certification programs.",
  },
  {
    title: "Work-Life Balance",
    description:
      "Remote-first culture, flexible hours, unlimited PTO, and comprehensive benefits. Happy teams build better products.",
  },
]

export function TeamSection() {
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

  return (
    <section
      id="team"
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">Meet Our Team</h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            World-class experts passionate about building exceptional software and lasting partnerships
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className={`group bg-zinc-900/50 border-zinc-800 hover:border-${member.color}-500/50 overflow-hidden transition-all duration-700 hover:scale-105 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${200 + index * 50}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent opacity-80" />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className={`text-sm font-medium ${member.color === "cyan" ? "text-cyan-400" : "text-purple-400"}`}>
                    {member.role}
                  </p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">{member.bio}</p>

                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <a
                    href={member.linkedin}
                    className={`p-2 rounded-lg transition-colors ${
                      member.color === "cyan"
                        ? "hover:bg-cyan-500/10 text-zinc-400 hover:text-cyan-400"
                        : "hover:bg-purple-500/10 text-zinc-400 hover:text-purple-400"
                    }`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={member.twitter}
                    className={`p-2 rounded-lg transition-colors ${
                      member.color === "cyan"
                        ? "hover:bg-cyan-500/10 text-zinc-400 hover:text-cyan-400"
                        : "hover:bg-purple-500/10 text-zinc-400 hover:text-purple-400"
                    }`}
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className={`p-2 rounded-lg transition-colors ${
                      member.color === "cyan"
                        ? "hover:bg-cyan-500/10 text-zinc-400 hover:text-cyan-400"
                        : "hover:bg-purple-500/10 text-zinc-400 hover:text-purple-400"
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Why Join TechSphere?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyValues.map((value, index) => (
              <Card
                key={value.title}
                className="bg-zinc-900/50 border-zinc-800 hover:border-cyan-500/50 p-6 transition-all duration-300 hover:scale-105"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h4 className="text-lg font-semibold text-white mb-3">{value.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card
          className={`mt-16 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border-cyan-500/20 p-8 md:p-12 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Join Our Growing Team</h3>
          <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
            We're always looking for talented individuals who are passionate about technology and want to make an
            impact. Check out our open positions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#careers"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300"
            >
              View Open Positions
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500 font-semibold rounded-lg transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
