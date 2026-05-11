import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/asset-management')({
  head: () => ({
    meta: [
      { title: 'Asset Management | Dolphin Group' },
      { name: 'description', content: 'Dolphin Group applies a family-office approach to asset management, focusing on long-term capital preservation, income generation, and selective growth across public equities and fixed income.' },
    ],
  }),
  component: AssetManagementPage,
})

function AssetManagementPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(135deg, #1a2a3a 25%, transparent 25%), linear-gradient(225deg, #1a2a3a 25%, transparent 25%), linear-gradient(45deg, #1a2a3a 25%, transparent 25%), linear-gradient(315deg, #1a2a3a 25%, transparent 25%)', backgroundPosition: '20px 0, 20px 0, 0 0, 0 0', backgroundSize: '40px 40px' }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 via-[#0a1628]/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <span className="inline-block text-[#2d8bb4] font-medium text-sm uppercase tracking-widest mb-6">Asset Management</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Disciplined Capital Stewardship<br />Across Public Markets
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10">
              Dolphin Group applies a family-office approach to asset management, focusing on long-term capital preservation, income generation, and selective growth across public equities and fixed income.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#philosophy" className="inline-flex items-center gap-2 px-8 py-4 bg-[#2d8bb4] text-[#0a1628] font-semibold rounded-lg hover:bg-[#d4b876] transition-all duration-300">
                Our Investment Approach
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Contact Dolphin Group
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="section-label">Overview</span>
            <h2 className="section-heading mt-4">A Patient, Long-Term Approach</h2>
            <p className="text-gray-600 text-lg leading-relaxed mt-6">
              Dolphin Group's Asset Management approach is built on patience, selectivity, and disciplined oversight. The portfolio is designed to participate in long-term public market growth while maintaining a strong emphasis on downside awareness, liquidity, and income stability.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4">
              The portfolio is diversified across public equities and fixed income, with allocations adjusted based on market conditions, liquidity needs, and capital preservation objectives.
            </p>
          </div>
        </div>
      </section>

      {/* Family Office Philosophy */}
      <section id="philosophy" className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#2d8bb4] font-medium text-sm uppercase tracking-widest">Philosophy</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4" style={{ fontFamily: 'Georgia, serif' }}>Family Office Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Capital Preservation', desc: 'Protecting capital first, with risk management integrated into every investment decision.' },
              { title: 'Long-Term Compounding', desc: 'Focusing on steady, sustainable growth through patience and reinvestment.' },
              { title: 'Risk-Aware Allocation', desc: 'Constructing portfolios with careful attention to correlation, volatility, and drawdown risk.' },
              { title: 'Generational Stewardship', desc: 'Managing assets with a multi-generation perspective, not short-term speculation.' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-500">
                <div className="w-12 h-12 rounded-full border border-[#2d8bb4] flex items-center justify-center mb-6">
                  <span className="text-[#2d8bb4] font-semibold">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Georgia, serif' }}>{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-white/50 italic text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif' }}>
              "Our philosophy reflects the mindset of a private family office: protect capital first, compound thoughtfully, and make investment decisions with a long-term horizon rather than short-term speculation."
            </p>
          </div>
        </div>
      </section>

      {/* Investment Strategy */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Strategy</span>
            <h2 className="section-heading mt-4">Investment Strategy</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Public Equities */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#0a1628] flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0a1628]" style={{ fontFamily: 'Georgia, serif' }}>Public Equities</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'High-quality businesses with durable models',
                  'Dividend-paying companies with strong cash flow',
                  'Global and North American market exposure',
                  'Sector diversification across industries',
                  'Long-term ownership mindset',
                  'Selective tactical opportunities',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#2d8bb4] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-500 text-sm mt-6 italic">
                The public equities allocation focuses on high-quality companies with durable business models, strong balance sheets, recurring cash flow, and long-term growth potential.
              </p>
            </div>

            {/* Fixed Income */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#0a1628] flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0a1628]" style={{ fontFamily: 'Georgia, serif' }}>Fixed Income</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Government bonds',
                  'Investment-grade corporate bonds',
                  'Short- and intermediate-duration instruments',
                  'Income generation focus',
                  'Capital stability emphasis',
                  'Liquidity management',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#2d8bb4] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-500 text-sm mt-6 italic">
                The fixed income allocation is designed to support portfolio stability, liquidity, and recurring income with attention to credit quality and interest-rate sensitivity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#2d8bb4] font-medium text-sm uppercase tracking-widest">Principles</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4" style={{ fontFamily: 'Georgia, serif' }}>Core Principles</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Quality over speculation',
              'Diversification across sectors and issuers',
              'Income and liquidity awareness',
              'Downside risk management',
              'Long-term compounding',
              'Transparent oversight',
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all">
                <span className="text-[#2d8bb4] font-bold text-lg">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-white/80 mt-2 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Management */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Risk Management</span>
              <h2 className="section-heading mt-4">Institutional Oversight</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                Risk management is integrated into the investment process. Dolphin Group emphasizes diversification, liquidity, credit quality, and periodic portfolio review to help ensure the portfolio remains aligned with long-term objectives.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-4">
                {[
                  'Asset allocation discipline',
                  'Credit quality monitoring',
                  'Duration and interest-rate sensitivity review',
                  'Sector and issuer concentration limits',
                  'Liquidity review',
                  'Periodic rebalancing',
                  'Performance and risk reporting',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
                    <div className="w-8 h-8 rounded-full bg-[#0a1628] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reporting & Oversight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Reporting</span>
            <h2 className="section-heading mt-4">Reporting & Oversight</h2>
            <p className="section-subheading mx-auto mt-6">
              Clear reporting and oversight are central to the asset management process. Portfolio activity, allocation, income, and performance are reviewed regularly to support informed decision-making and disciplined execution.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Portfolio summaries',
              'Asset allocation reporting',
              'Performance tracking',
              'Income reporting',
              'Risk and concentration review',
              'Quarterly review process',
              'Manager / custodian coordination',
            ].map((item, i) => (
              <div key={i} className="bg-[#f5f3f0] rounded-xl p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-[#0a1628] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Role */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#2d8bb4] font-medium text-sm uppercase tracking-widest">Strategic Role</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Integrated With Dolphin Group</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Asset management provides Dolphin Group with a disciplined public-market investment platform that complements its longer-term real estate and development activities. Together, these capabilities support a diversified approach to capital growth, liquidity, and strategic opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center bg-white rounded-3xl p-12 shadow-xl">
            <h2 className="text-3xl font-bold text-[#0a1628] mb-4" style={{ fontFamily: 'Georgia, serif' }}>Private Asset Management Inquiries</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              For questions regarding Dolphin Group's asset management approach, portfolio oversight, or private investment activities, please contact Dolphin Group directly.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#0a1628] text-white font-semibold rounded-lg hover:bg-[#1a2a3a] transition-all duration-300">
              Contact Dolphin Group
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-[#0a1628] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/40 text-xs text-center leading-relaxed">
            This page is for general informational purposes only and does not constitute investment advice, an offer to sell, or a solicitation to buy any security or investment product. Portfolio descriptions and allocations are illustrative only. Any investment activity is subject to risk, including possible loss of capital. Past performance is not indicative of future results.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}