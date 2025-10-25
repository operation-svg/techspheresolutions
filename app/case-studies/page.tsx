import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { caseStudies } from "@/lib/case-studies-data"

export const metadata: Metadata = {
  title: "Case Studies | TechSphere Solutions",
  description:
    "Explore our success stories and see how we've helped businesses transform and grow through innovative technology solutions.",
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 py-32 md:px-12 lg:px-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <h1 className="mb-6 text-balance text-5xl font-bold text-white md:text-6xl lg:text-7xl">Success Stories</h1>
          <p className="mx-auto max-w-3xl text-pretty text-xl text-zinc-400 leading-relaxed md:text-2xl">
            Real results from real clients. Discover how we've helped businesses across industries transform through
            innovative technology solutions.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="group bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 overflow-hidden transition-all duration-500 hover:scale-105"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={study.image || "/placeholder.svg"}
                    alt={study.client}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <img src={study.logo || "/placeholder.svg"} alt={`${study.client} logo`} className="h-12" />
                  </div>
                  <span
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                      study.color === "cyan" ? "bg-cyan-500/90 text-white" : "bg-purple-500/90 text-white"
                    }`}
                  >
                    {study.industry}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {study.client}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-400 mb-4">
                      <Clock className="w-4 h-4" />
                      <span>{study.timeline}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-red-400" />
                        Challenge
                      </h4>
                      <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">{study.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">Results</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {study.results.slice(0, 2).map((result, idx) => (
                          <div
                            key={idx}
                            className={`p-2 rounded text-center ${
                              study.color === "cyan"
                                ? "bg-cyan-500/10 border border-cyan-500/30"
                                : "bg-purple-500/10 border border-purple-500/30"
                            }`}
                          >
                            <div
                              className={`text-lg font-bold ${
                                study.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                              }`}
                            >
                              {result.metric}
                            </div>
                            <div className="text-xs text-zinc-400">{result.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {study.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded border border-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                        {study.techStack.length > 3 && (
                          <span className="px-2 py-1 bg-zinc-800 text-zinc-400 text-xs rounded border border-zinc-700">
                            +{study.techStack.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <Link href={`/case-studies/${study.id}`}>
                    <Button
                      variant="ghost"
                      className={`w-full mt-4 ${
                        study.color === "cyan"
                          ? "text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                          : "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                      } group/btn`}
                    >
                      Read Full Case Study
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <Card className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/30 p-12">
            <h2 className="text-3xl font-bold text-white mb-4 md:text-4xl">Ready to Write Your Success Story?</h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Let's discuss how we can help you achieve similar results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-zinc-700 text-white hover:bg-zinc-800 bg-transparent"
                >
                  View Our Services
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
