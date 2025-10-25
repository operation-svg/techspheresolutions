import { Facebook, Twitter, Linkedin, Instagram, Github, Mail, Phone, MapPin, Award } from "lucide-react"
import Link from "next/link"

const footerLinks = {
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Team", href: "#team" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "Careers", href: "#team" },
  ],
  services: [
    { name: "Web Development", href: "#services" },
    { name: "Mobile Apps", href: "#services" },
    { name: "AI Solutions", href: "#services" },
    { name: "Cloud & DevOps", href: "#services" },
    { name: "UX/UI Design", href: "#services" },
    { name: "Cybersecurity", href: "#services" },
  ],
  resources: [
    { name: "Blog", href: "#blog" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "Security", href: "#" },
  ],
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com/techsphere", color: "hover:text-blue-500" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/techsphere", color: "hover:text-sky-400" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/techsphere", color: "hover:text-blue-600" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/techsphere", color: "hover:text-pink-500" },
  { name: "GitHub", icon: Github, href: "https://github.com/techsphere", color: "hover:text-slate-300" },
]

const offices = [
  { city: "New York", address: "123 Broadway, NY 10001" },
  { city: "London", address: "45 Tech Street, EC2A 4BX" },
  { city: "Dubai", address: "Dubai Internet City" },
  { city: "Singapore", address: "1 Marina Boulevard" },
]

export function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_80%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-white">
                TechSphere<span className="text-cyan-400">.</span>
              </span>
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed">
              We turn ambitious ideas into market-leading products. Trusted by 200+ companies across 50 countries.
            </p>

            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <div className="flex items-center gap-1 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                <Award className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-cyan-400 font-medium">Top Developer 2024</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full">
                <span className="text-xs text-purple-400 font-medium">ISO 27001</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                <span className="text-xs text-cyan-400 font-medium">SOC 2</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 transition-all duration-300 hover:bg-slate-800 hover:border-cyan-500/50 hover:scale-110 ${social.color}`}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-8 border-t border-slate-800">
          <h3 className="text-white font-semibold mb-6 text-center">Global Offices</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-white font-medium">{office.city}</h4>
                </div>
                <p className="text-sm text-slate-400">{office.address}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="py-6 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-slate-400">
              <a
                href="mailto:info@techspheresolutions.net"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@techspheresolutions.net
              </a>
              <a href="tel:+12125550123" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                <Phone className="w-4 h-4" />
                +1 (212) 555-0123
              </a>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} TechSphere Solutions. All rights reserved.</p>
            <p className="text-slate-500">
              Built with <span className="text-cyan-400">passion</span> by TechSphere Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
