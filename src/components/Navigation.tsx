import { Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Vision', to: '/vision' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gateway Development', to: '/gateway' },
  { label: 'Investment', to: '/investment' },
  { label: 'Experience', to: '/experience' },
  { label: 'Asset Management', to: '/asset-management' },
  { label: 'Contact', to: '/contact' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a1628]/95 backdrop-blur-md shadow-2xl py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <img src="/logo.png" alt="Dolphin Group Logo" className="w-12 h-12 object-contain rounded-lg" />
            <div>
              <span className="text-white font-bold text-xl tracking-tight">DOLPHIN GROUP</span>
              <span className="hidden sm:block text-white/60 text-xs tracking-widest uppercase">Niagara Falls Development</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 px-5 py-2.5 bg-gradient-to-r from-[#2d8bb4] to-[#1e5a7f] text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-[#2d8bb4]/30 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="xl:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-white text-base font-medium px-4 py-3 rounded-lg hover:bg-white/10 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 mx-4 px-5 py-3 bg-gradient-to-r from-[#2d8bb4] to-[#1e5a7f] text-white text-center font-semibold rounded-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Dolphin Group Logo" className="w-10 h-10 object-contain rounded-lg" />
              <div>
                <span className="font-bold text-lg tracking-tight">DOLPHIN GROUP</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              A development and investment group advancing strategic residential, commercial, hospitality, and mixed-use opportunities in Niagara Falls.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 text-[#2d8bb4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Niagara Falls, Ontario, Canada</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#2d8bb4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@dolphingroup.ca</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link to="/investment" className="hover:text-white transition-colors">Investment Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Dolphin Group. All rights reserved.
            </p>
            <p className="text-white/40 text-xs max-w-xl text-center md:text-right">
              All concepts, renderings, uses, approvals, densities, and timelines are preliminary and subject to due diligence, municipal approvals, partner agreements, market conditions, and applicable regulations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}