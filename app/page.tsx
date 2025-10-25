import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { PricingSection } from "@/components/pricing-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { TeamSection } from "@/components/team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ProductsSection } from "@/components/products-section"
import { BlogSection } from "@/components/blog-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="dark">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <CaseStudiesSection />
      <PricingSection />
      <TechStackSection />
      <TeamSection />
      <TestimonialsSection />
      <ProductsSection />
      <BlogSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
