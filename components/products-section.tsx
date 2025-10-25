"use client"

import { useState, useEffect } from "react"
import { ExternalLink, Smartphone, CreditCard, ShoppingCart, TrendingUp, Globe } from "lucide-react"

const products = [
  {
    id: "litepos",
    name: "LitePOS",
    tagline: "Cloud-Based Retail POS System",
    description:
      "LitePOS is a simple and easy-to-use cloud-based retail POS system for smooth selling. It allows clients to edit, add, and change the prices of any product and applies the changes to all branches in real-time.",
    features: [
      "Real-time inventory management",
      "Multi-branch synchronization",
      "Cloud-based accessibility",
      "Customizable pricing",
    ],
    icon: CreditCard,
    link: "https://litepos.com",
    image: "/litepos-dashboard-interface.jpg",
    color: "cyan",
  },
  {
    id: "digibank",
    name: "Digibank",
    tagline: "Digital Banking Platform",
    description:
      "A comprehensive digital banking solution that provides seamless financial services. Digibank offers secure transactions, account management, and innovative fintech features for modern banking needs.",
    features: [
      "Secure digital transactions",
      "Account management dashboard",
      "Mobile banking integration",
      "Advanced security protocols",
    ],
    icon: TrendingUp,
    link: "https://digibank.com",
    image: "/digital-banking-app-interface.jpg",
    color: "blue",
  },
  {
    id: "howdy",
    name: "Howdy",
    tagline: "Team Communication Platform",
    description:
      "Howdy revolutionizes team communication with real-time messaging, video conferencing, and collaboration tools. Built for remote teams to stay connected and productive.",
    features: ["Real-time messaging", "Video conferencing", "File sharing & collaboration", "Team productivity tools"],
    icon: Globe,
    link: "https://howdy.com",
    image: "/team-communication-platform-interface.jpg",
    color: "green",
  },
  {
    id: "wasilni",
    name: "Wasilni",
    tagline: "Delivery & Logistics Solution",
    description:
      "Wasilni is a comprehensive delivery and logistics platform that connects businesses with customers. Track shipments, manage deliveries, and optimize routes in real-time.",
    features: ["Real-time tracking", "Route optimization", "Delivery management", "Customer notifications"],
    icon: ShoppingCart,
    link: "https://wasilni.com",
    image: "/delivery-logistics-app-interface.jpg",
    color: "orange",
  },
  {
    id: "smartshop",
    name: "SmartShop",
    tagline: "E-Commerce Platform",
    description:
      "SmartShop is an intelligent e-commerce platform with AI-powered recommendations, inventory management, and seamless checkout experiences for online retailers.",
    features: ["AI-powered recommendations", "Inventory management", "Secure payment gateway", "Analytics dashboard"],
    icon: ShoppingCart,
    link: "https://smartshop.com",
    image: "/e-commerce-platform-interface.jpg",
    color: "purple",
  },
  {
    id: "mobisales",
    name: "Mobisales",
    tagline: "Mobile Sales Management",
    description:
      "Mobisales empowers sales teams with mobile-first CRM, lead tracking, and performance analytics. Close deals faster with real-time insights and automated workflows.",
    features: ["Mobile CRM", "Lead tracking", "Performance analytics", "Automated workflows"],
    icon: Smartphone,
    link: "https://mobisales.com",
    image: "/mobile-sales-crm-interface.jpg",
    color: "red",
  },
]

export function ProductsSection() {
  const [activeProduct, setActiveProduct] = useState(products[0])
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("products")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const handleProductChange = (product: (typeof products)[0]) => {
    if (product.id === activeProduct.id) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveProduct(product)
      setIsTransitioning(false)
    }, 300)
  }

  const Icon = activeProduct.icon

  return (
    <section id="products" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-cyan-400">Products</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Innovative software solutions designed to transform your business operations
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Product Navigation Sidebar */}
            <div
              className={`lg:col-span-3 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="space-y-2">
                {products.map((product, index) => {
                  const ProductIcon = product.icon
                  return (
                    <button
                      key={product.id}
                      onClick={() => handleProductChange(product)}
                      className={`w-full text-left p-4 rounded-lg transition-all duration-300 group ${
                        activeProduct.id === product.id
                          ? "bg-cyan-500/10 border-l-4 border-cyan-500"
                          : "bg-slate-800/30 border-l-4 border-transparent hover:bg-slate-800/50 hover:border-slate-600"
                      }`}
                      style={{
                        transitionDelay: `${index * 50}ms`,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg transition-colors ${
                            activeProduct.id === product.id
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "bg-slate-700/50 text-slate-400 group-hover:text-slate-300"
                          }`}
                        >
                          <ProductIcon className="w-5 h-5" />
                        </div>
                        <span
                          className={`font-semibold transition-colors ${
                            activeProduct.id === product.id ? "text-white" : "text-slate-400 group-hover:text-white"
                          }`}
                        >
                          {product.name}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Product Details */}
            <div
              className={`lg:col-span-9 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
                {/* Product Image */}
                <div className="relative h-64 md:h-80 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    }`}
                  >
                    <img
                      src={activeProduct.image || "/placeholder.svg"}
                      alt={activeProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  </div>

                  {/* Product Icon Overlay */}
                  <div className="absolute top-6 left-6">
                    <div className="bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4">
                      <Icon className="w-8 h-8 text-cyan-400" />
                    </div>
                  </div>
                </div>

                {/* Product Content */}
                <div
                  className={`p-8 transition-all duration-500 ${
                    isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  }`}
                >
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold text-white mb-2">{activeProduct.name}</h3>
                    <p className="text-cyan-400 text-lg font-medium">{activeProduct.tagline}</p>
                  </div>

                  <p className="text-slate-300 text-lg leading-relaxed mb-6">{activeProduct.description}</p>

                  {/* Features Grid */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {activeProduct.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                        <span className="text-slate-400">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <a
                    href={activeProduct.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
                  >
                    <Globe className="w-5 h-5" />
                    Visit {activeProduct.name}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
