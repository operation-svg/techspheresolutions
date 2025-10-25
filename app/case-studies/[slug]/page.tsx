import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, CheckCircle2, TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { caseStudies } from "@/lib/case-studies-data"
import ReactMarkdown from "react-markdown"

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.id,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudies.find((s) => s.id === params.slug)

  if (!study) {
    return {
      title: "Case Study Not Found",
    }
  }

  return {
    title: `${study.client} Case Study | TechSphere Solutions`,
    description: study.challenge,
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((s) => s.id === params.slug)

  if (!study) {
    notFound()
  }

  const relatedStudies = caseStudies.filter((s) => s.id !== study.id).slice(0, 2)

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 py-20 md:px-12 lg:px-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]" />

        <div className="relative mx-auto max-w-5xl">
          <Link href="/case-studies">
            <Button variant="ghost" className="text-zinc-400 hover:text-white mb-8 -ml-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
            </Button>
          </Link>

          <div className="mb-8">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
                study.color === "cyan" ? "bg-cyan-500/20 text-cyan-400" : "bg-purple-500/20 text-purple-400"
              }`}
            >
              {study.industry}
            </span>
            <h1 className="text-4xl font-bold text-white mb-4 md:text-5xl lg:text-6xl">{study.client}</h1>
            <div className="flex items-center gap-4 text-zinc-400">
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {study.timeline}
              </span>
              <span>•</span>
              <span>{study.tags.join(" • ")}</span>
            </div>
          </div>

          <div className="relative h-96 rounded-xl overflow-hidden">
            <img src={study.image || "/placeholder.svg"} alt={study.client} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="px-6 py-12 md:px-12 lg:px-20 bg-slate-900/50">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-zinc-900/50 border-zinc-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-red-400" />
                The Challenge
              </h3>
              <p className="text-zinc-400 leading-relaxed">{study.challenge}</p>
            </Card>

            <Card className="bg-zinc-900/50 border-zinc-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                Our Solution
              </h3>
              <p className="text-zinc-400 leading-relaxed">{study.solution}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-12 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Results That Matter</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {study.results.map((result, index) => (
              <Card
                key={index}
                className={`p-6 text-center ${
                  study.color === "cyan" ? "bg-cyan-500/10 border-cyan-500/30" : "bg-purple-500/10 border-purple-500/30"
                }`}
              >
                <div
                  className={`text-3xl md:text-4xl font-bold mb-2 ${
                    study.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                  }`}
                >
                  {result.metric}
                </div>
                <div className="text-sm text-zinc-400">{result.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Full Content */}
      <section className="px-6 py-12 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <Card className="bg-zinc-900/50 border-zinc-800 p-8 md:p-12">
            <article className="prose prose-invert prose-cyan max-w-none">
              <ReactMarkdown>{study.fullContent}</ReactMarkdown>
            </article>
          </Card>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 py-12 md:px-12 lg:px-20 bg-slate-900/50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technology Stack</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {study.techStack.map((tech) => (
              <Card key={tech} className="bg-zinc-900/50 border-zinc-800 px-6 py-3">
                <span className="text-white font-medium">{tech}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 py-12 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <Card className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/50 border-zinc-800 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <img
                src={study.testimonial.image || "/placeholder.svg"}
                alt={study.testimonial.author}
                className="w-24 h-24 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-xl text-zinc-300 italic leading-relaxed mb-6">"{study.testimonial.quote}"</p>
                <div>
                  <p className="text-white font-semibold text-lg">{study.testimonial.author}</p>
                  <p className="text-zinc-400">{study.testimonial.role}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedStudies.length > 0 && (
        <section className="px-6 py-20 md:px-12 lg:px-20 bg-slate-900/50">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">More Success Stories</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedStudies.map((relatedStudy) => (
                <Card
                  key={relatedStudy.id}
                  className="group bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 overflow-hidden transition-all duration-500 hover:scale-105"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedStudy.image || "/placeholder.svg"}
                      alt={relatedStudy.client}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <img
                        src={relatedStudy.logo || "/placeholder.svg"}
                        alt={`${relatedStudy.client} logo`}
                        className="h-10"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {relatedStudy.client}
                    </h3>
                    <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{relatedStudy.challenge}</p>
                    <Link href={`/case-studies/${relatedStudy.id}`}>
                      <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 p-0">
                        Read Case Study
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <Card className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/30 p-12">
            <h2 className="text-3xl font-bold text-white mb-4 md:text-4xl">Ready to Achieve Similar Results?</h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Let's discuss how we can help transform your business with innovative technology solutions.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </main>
  )
}
