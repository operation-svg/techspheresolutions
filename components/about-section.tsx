"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Users, Award, Globe, TrendingUp, Target, Lightbulb, Shield, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"

interface StatCardProps {
  icon: React.ReactNode
  value: string
  label: string
  delay: number
}

function StatCard({ icon, value, label, delay }: StatCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  const targetNumber = Number.parseInt(value.replace(/\D/g, ""))
  const suffix = value.replace(/[0-9]/g, "")

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = targetNumber / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= targetNumber) {
        setCount(targetNumber)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, targetNumber])

  return (
    <Card
      ref={ref}
      className={`bg-zinc-900/50 backdrop-blur-sm border-cyan-500/20 p-8 flex flex-col items-center justify-center text-center transition-all duration-700 hover:bg-zinc-900/70 hover:scale-105 hover:border-cyan-500/40 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-cyan-400 mb-4">{icon}</div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        {isVisible ? `${count}${suffix}` : `0${suffix}`}
      </div>
      <div className="text-zinc-400 text-sm md:text-base">{label}</div>
    </Card>
  )
}

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "We embrace cutting-edge technology to deliver solutions that give you a competitive edge.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Client-Centric",
      description: "Your success is our success. We build lasting partnerships, not just projects.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Quality Obsessed",
      description: "We don't ship until it's perfect. Every line of code meets our rigorous standards.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Transparency",
      description: "Clear communication, honest timelines, and no hidden costs. Ever.",
    },
  ]

  return (
    <section id="about" className="min-h-screen bg-slate-950 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">Who We Are</h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in digital transformation across 50+ countries
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-balance">
              We Build Software That Doesn't Just Work—It Wins
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Founded with a vision to bridge the gap between cutting-edge technology and real business needs,
              TechSphere Solutions has grown into a global leader trusted by Fortune 50 companies and ambitious
              startups alike.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Our team of 20+ expert engineers, designers, and strategists work across four continents, delivering
              solutions that don't just meet expectations—they exceed them. We've helped our clients generate over $50K
              in revenue and serve millions of users worldwide.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Every project we undertake is driven by our obsessive commitment to quality, innovation, and building
              lasting partnerships. When you work with TechSphere, you're not just hiring developers—you're gaining a
              strategic technology partner invested in your success.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <StatCard
              icon={<Users size={48} strokeWidth={1.5} />}
              value="20+"
              label="Expert Team Members"
              delay={400}
            />
            <StatCard
              icon={<Award size={48} strokeWidth={1.5} />}
              value="50+"
              label="Projects Delivered"
              delay={600}
            />
            <StatCard icon={<Globe size={48} strokeWidth={1.5} />} value="5+" label="Countries Served" delay={800} />
            <StatCard
              icon={<TrendingUp size={48} strokeWidth={1.5} />}
              value="98%"
              label="Client Satisfaction"
              delay={1000}
            />
          </div>
        </div>

        <div
          className={`mb-16 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className={`bg-zinc-900/50 backdrop-blur-sm border-purple-500/20 p-6 text-center transition-all duration-700 hover:bg-zinc-900/70 hover:scale-105 hover:border-purple-500/40 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <div className="text-purple-400 mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card
          className={`bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 backdrop-blur-sm border-cyan-500/20 p-8 md:p-12 lg:p-16 text-center transition-all duration-1000 delay-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-zinc-300 text-lg leading-relaxed max-w-4xl mx-auto text-pretty">
            We partner with ambitious companies to build software that doesn't just work—it wins. Our mission is to turn
            your boldest ideas into market-leading products through cutting-edge technology and obsessive attention to
            detail.
          </p>
        </Card>
      </div>
    </section>
  )
}
