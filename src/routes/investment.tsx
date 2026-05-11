import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/investment')({
  head: () => ({
    meta: [
      { title: 'Investment Opportunity | Dolphin Group Niagara Falls' },
      { name: 'description', content: 'Partner with Dolphin Group on Niagara Falls development opportunities. We seek development partners, investors, and strategic collaborators.' },
    ],
  }),
  component: InvestmentPage,
})

function InvestmentPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" alt="" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label">Investment</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">Investment Opportunity</h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            Dolphin Group is seeking development partners, investors, and strategic collaborators for landmark Niagara Falls development opportunities.
          </p>
        </div>
      </section>

      {/* Opportunity Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Overview</span>
              <h2 className="section-heading mt-4">The Opportunity</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                Dolphin Group presents a unique opportunity for qualified developers, investors, and strategic partners to participate in the Niagara Falls Gateway Development — a landmark mixed-use project near the Rainbow Bridge.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                We are open to development partnerships, joint ventures, acquisition discussions, and strategic proposals. Dolphin Group can act as a catalyst or silent partner while a qualified developer brings resources, expertise, approvals strategy, and execution capability.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                This is a rare opportunity to participate in the transformation of one of the world's most recognizable tourism destinations — with a mixed-use concept designed to serve the millions of annual visitors to Niagara Falls.
              </p>
            </div>
            <div className="bg-[#f5f3f0] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#0a1628] mb-6">Key Investment Highlights</h3>
              <div className="space-y-4">
                {[
                  { label: 'Location', value: 'Gateway district near Rainbow Bridge' },
                  { label: 'Use', value: 'Mixed-use: hotel, residential, retail' },
                  { label: 'Market', value: '14M+ annual visitors' },
                  { label: 'Status', value: 'Pre-development, subject to approvals' },
                  { label: 'Partner Role', value: 'Catalyst / Silent Partner' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-start gap-4 pb-4 border-b border-gray-200 last:border-0">
                    <span className="text-gray-500 text-sm">{item.label}</span>
                    <span className="text-[#0a1628] font-medium text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal Partner */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Who We're Looking For</span>
            <h2 className="section-heading mt-4">Ideal Partner Profile</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Real Estate Developers', desc: 'Experienced developers with a proven track record in mixed-use, hospitality, or residential developments.' },
              { title: 'REITs & Institutions', desc: 'Real estate investment trusts and institutional investors seeking destination tourism development opportunities.' },
              { title: 'Hotel Operators', desc: 'Established hotel brands or operators interested in a flagship Niagara Falls location.' },
              { title: 'Private Equity', desc: 'Private equity firms with real estate development expertise seeking opportunistic investments.' },
              { title: 'Family Offices', desc: 'Family offices looking for long-term real estate investments in established tourism markets.' },
              { title: 'Development Teams', desc: 'Qualified development teams with planning, approvals, construction, and management expertise.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Structures */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Flexible Structures</span>
            <h2 className="section-heading mt-4">Partnership Structures</h2>
            <p className="section-subheading mx-auto mt-6">
              Dolphin Group is open to various partnership structures depending on partner capabilities and preferences.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Joint Venture', desc: 'Co-develop the project as equal partners with shared equity, risk, and returns.' },
              { title: 'Land Sale', desc: 'Acquisition of Dolphin Group\'s land position at fair market value.' },
              { title: 'Silent Partner', desc: 'Dolphin Group retains ownership while a lead developer executes the project.' },
              { title: 'Advisory Role', desc: 'Dolphin Group provides land, local knowledge, and guidance as an advisor.' },
            ].map((item, i) => (
              <div key={i} className="bg-[#f5f3f0] rounded-xl p-6 text-center card-hover">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">{i + 1}</span>
                </div>
                <h3 className="font-bold text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Due Diligence */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="section-label text-[#4aa8d1]">Due Diligence</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">Available Materials</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Qualified parties can request access to due diligence materials following a confidential inquiry. Materials include:
              </p>
              <ul className="space-y-3">
                {[
                  'Concept renderings and site plans',
                  'Market analysis and demand studies',
                  'Prior traffic impact study',
                  'Environmental due diligence reports',
                  'Land title and ownership documentation',
                  'Planning status and regulatory context',
                  'Financial projections (preliminary)',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#4aa8d1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 w-full">
                <h3 className="text-xl font-bold text-white mb-6">Request Information</h3>
                <p className="text-white/60 mb-6">
                  Submit an inquiry to receive our confidential investment information package and discuss partnership opportunities.
                </p>
                <Link to="/contact" className="btn-primary w-full justify-center text-center">
                  Submit an Inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Process</span>
            <h2 className="section-heading mt-4">Submission Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Initial Inquiry', desc: 'Submit your inquiry through our contact form with basic information about your interest and background.' },
              { step: '2', title: 'Confidential Discussion', desc: 'Schedule a confidential call to discuss the opportunity, answer questions, and assess fit.' },
              { step: '3', title: 'NDA & Materials', desc: 'Execute a non-disclosure agreement and receive access to due diligence materials.' },
              { step: '4', title: 'Proposal', desc: 'Submit a formal partnership proposal for Dolphin Group\'s review and consideration.' },
            ].map((item, i) => (
              <div key={i} className="relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#2d8bb4] to-transparent" />
                )}
                <div className="bg-[#f5f3f0] rounded-xl p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-[#0a1628] mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0a1628] rounded-3xl p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Explore This Opportunity?</h2>
            <p className="text-white/70 text-xl max-w-2xl mx-auto mb-10">
              Connect with Dolphin Group to discuss investment and partnership opportunities for the Niagara Falls Gateway Development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg">
                Request Information
              </Link>
              <Link to="/contact" className="btn-secondary text-lg">
                Submit an Inquiry
              </Link>
              <Link to="/contact" className="btn-secondary text-lg">
                Schedule a Discussion
              </Link>
            </div>
            <div className="mt-8">
              <Link to="/gateway" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                View Gateway Development Details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 p-6 bg-[#f5f3f0] rounded-xl shadow-sm">
            <svg className="w-6 h-6 text-[#2d8bb4] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-semibold text-[#0a1628] mb-2">Investment Disclaimer</h4>
              <p className="text-gray-600 text-sm">
                This page does not constitute an offer to sell or a solicitation of an offer to buy any securities. Investment involves risk, and past performance is not indicative of future results. All information is provided for informational purposes only and is subject to change without notice. Prospective investors should conduct their own due diligence and consult with qualified legal, tax, and financial advisors before making any investment decision. All concepts, densities, timelines, and financial projections are preliminary and subject to municipal approvals, market conditions, and applicable regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}