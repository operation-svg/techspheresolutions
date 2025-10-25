"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    slug: "future-of-ai-in-software-development",
    title: "The Future of AI in Software Development",
    excerpt:
      "Exploring how artificial intelligence is revolutionizing the way we build software and what it means for developers.",
    category: "Blog",
    author: "Sarah Johnson",
    authorImage: "/professional-woman-doctor.png",
    date: "January 15, 2025",
    readTime: "8 min read",
    image: "/blog-ai-healthcare.jpg",
    tags: ["AI", "Software Development", "Technology Trends"],
    color: "cyan",
  },
  {
    id: 2,
    slug: "cloud-native-architecture-best-practices",
    title: "Cloud-Native Architecture: Best Practices for 2025",
    excerpt:
      "A comprehensive guide to building scalable, resilient cloud-native applications using modern architectural patterns.",
    category: "Blog",
    author: "David Martinez",
    authorImage: "/professional-asian-executive.png",
    date: "January 10, 2025",
    readTime: "10 min read",
    image: "/blog-nextjs-saas.jpg",
    tags: ["Cloud", "DevOps", "Architecture"],
    color: "purple",
  },
  {
    id: 3,
    slug: "mobile-app-development-trends-2025",
    title: "Mobile App Development Trends to Watch in 2025",
    excerpt:
      "Discover the latest trends shaping mobile app development and how they'll impact the future of mobile experiences.",
    category: "Blog",
    author: "Alex Thompson",
    authorImage: "/professional-woman-educator.jpg",
    date: "January 5, 2025",
    readTime: "7 min read",
    image: "/blog-mobile-security.jpg",
    tags: ["Mobile Development", "Trends", "Innovation"],
    color: "cyan",
  },
]

const categories = ["All", "Blog", "Case Studies"]

export function BlogSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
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

  const filteredPosts =
    selectedCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  return (
    <section id="blog" ref={sectionRef} className="min-h-screen bg-slate-950 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-balance text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Insights & Resources
          </h2>
          <p className="text-pretty text-lg text-zinc-400 md:text-xl max-w-3xl mx-auto leading-relaxed">
            Expert insights on technology, development best practices, and industry trends
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <Card
              key={post.id}
              className={`group bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 overflow-hidden transition-all duration-700 hover:scale-105 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-60" />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    post.color === "cyan" ? "bg-cyan-500/90 text-white" : "bg-purple-500/90 text-white"
                  }`}
                >
                  {post.category}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2 py-1 bg-zinc-800 text-zinc-400 text-xs rounded"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <img
                    src={post.authorImage || "/placeholder.svg"}
                    alt={post.author}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{post.author}</p>
                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <Button
                    variant="ghost"
                    className={`w-full ${
                      post.color === "cyan"
                        ? "text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                        : "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                    } group/btn`}
                  >
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Link href="/blog">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500 bg-transparent"
            >
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
