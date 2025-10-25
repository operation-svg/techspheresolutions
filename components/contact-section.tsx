"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const offices = [
  {
    country: "USA",
    city: "New York",
    address: "350 Fifth Avenue, Suite 4820, New York, NY 10118",
    phone: "+1 (212) 555-0123",
    email: "usa@techspheresolutions.net",
    timezone: "EST (UTC-5)",
    image: "/nyc-sunset-skyline.png",
  },
  {
    country: "Oman",
    city: "Muscat",
    address: "Al Khuwair, Building 142, Way 3017, Muscat 112",
    phone: "+968 2458 0000",
    email: "oman@techspheresolutions.net",
    timezone: "GST (UTC+4)",
    image: "/muscat-oman-city-skyline.jpg",
  },
  {
    country: "Turkey",
    city: "Istanbul",
    address: "Maslak Mahallesi, Ahi Evran Caddesi No:1, 34398 Sarıyer",
    phone: "+90 212 555 0199",
    email: "turkey@techspheresolutions.net",
    timezone: "TRT (UTC+3)",
    image: "/istanbul-turkey-bosphorus-skyline.jpg",
  },
  {
    country: "Syria",
    city: "Damascus",
    address: "Abu Rummaneh, Al Jalaa Street, Damascus",
    phone: "+963 11 333 4455",
    email: "syria@techspheresolutions.net",
    timezone: "EET (UTC+2)",
    image: "/damascus-syria-city-view.jpg",
  },
]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("contact")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 overflow-hidden"
    >
      {/* Animated Gradient Waves */}
      <div className="absolute inset-0 opacity-30">
        <div className="wave wave-1" />
        <div className="wave wave-2" />
        <div className="wave wave-3" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="orb orb-cyan" />
        <div className="orb orb-purple" />
        <div className="orb orb-pink" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid-pattern" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Don't be <span className="text-cyan-400">shy!</span>
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Say{" "}
            <span className="relative inline-block">
              Hi
              <span className="absolute bottom-0 left-0 w-full h-1 bg-cyan-400"></span>
            </span>
          </h3>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Reach out to us at any of our global offices
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {/* Contact Form */}
            <div
              className={`max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-700/30 p-8 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        placeholder=""
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        placeholder=""
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                      placeholder=""
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>

            <div
              className={`transition-all duration-1000 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Our Global Offices</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {offices.map((office, index) => (
                  <div
                    key={office.country}
                    className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group"
                    style={{
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    {/* City Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={office.image || "/placeholder.svg"}
                        alt={`${office.city} skyline`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <h4 className="text-2xl font-bold text-white mb-1">{office.city}</h4>
                        <p className="text-cyan-400 font-medium">{office.country}</p>
                      </div>
                    </div>

                    {/* Office Details */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-start gap-3 text-slate-300">
                        <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{office.address}</span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-300">
                        <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                        <a href={`tel:${office.phone}`} className="text-sm hover:text-cyan-400 transition-colors">
                          {office.phone}
                        </a>
                      </div>

                      <div className="flex items-center gap-3 text-slate-300">
                        <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                        <a href={`mailto:${office.email}`} className="text-sm hover:text-cyan-400 transition-colors">
                          {office.email}
                        </a>
                      </div>

                      <div className="flex items-center gap-3 text-slate-300">
                        <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm">{office.timezone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Animated Gradient Waves */
        .wave {
          position: absolute;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, 
            transparent 0%, 
            rgba(6, 182, 212, 0.1) 25%, 
            rgba(139, 92, 246, 0.1) 50%, 
            rgba(236, 72, 153, 0.1) 75%, 
            transparent 100%);
        }

        .wave-1 {
          top: -50%;
          left: -50%;
          animation: wave-rotate 20s linear infinite;
        }

        .wave-2 {
          top: -50%;
          left: -50%;
          animation: wave-rotate 30s linear infinite reverse;
          opacity: 0.5;
        }

        .wave-3 {
          top: -50%;
          left: -50%;
          animation: wave-rotate 40s linear infinite;
          opacity: 0.3;
        }

        @keyframes wave-rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        /* Floating Particles */
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: white;
          border-radius: 50%;
          opacity: 0;
          animation: particle-float linear infinite;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        }

        @keyframes particle-float {
          0% {
            opacity: 0;
            transform: translateY(0) translateX(0) scale(0);
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) translateX(50px) scale(1);
          }
        }

        /* Glowing Orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.4;
          animation: orb-float 15s ease-in-out infinite;
        }

        .orb-cyan {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.6) 0%, transparent 70%);
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .orb-purple {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, transparent 70%);
          top: 50%;
          right: 15%;
          animation-delay: 5s;
        }

        .orb-pink {
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, rgba(236, 72, 153, 0.5) 0%, transparent 70%);
          bottom: 20%;
          left: 30%;
          animation-delay: 10s;
        }

        @keyframes orb-float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        /* Grid Pattern */
        .grid-pattern {
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: grid-scroll 20s linear infinite;
        }

        @keyframes grid-scroll {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
      `}</style>
    </section>
  )
}
