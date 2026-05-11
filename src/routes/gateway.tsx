import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/gateway')({
  head: () => ({
    meta: [
      { title: 'Niagara Falls Gateway Development | Dolphin Group' },
      { name: 'description', content: 'A landmark mixed-use development opportunity near the Rainbow Bridge in Niagara Falls — hotel, residential, retail, and tourism-serving uses.' },
    ],
  }),
  component: GatewayPage,
})

function GatewayPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://i.postimg.cc/YCst37wm/Screenshot-2026-05-11-at-12-24-44-PM.png" alt="Niagara Falls Gateway" className="w-full h-full object-cover opacity-40" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-4 py-1 bg-[#2d8bb4]/20 border border-[#2d8bb4]/30 text-[#4aa8d1] text-sm font-semibold rounded-full mb-4">Featured Development</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Niagara Falls Gateway Development</h1>
          <p className="text-xl text-white/80 max-w-3xl leading-relaxed">
            A landmark mixed-use development opportunity near the Rainbow Bridge, combining high-end hospitality, residential, retail, and tourism-serving uses.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 text-sm rounded-lg">Mixed-Use</span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 text-sm rounded-lg">Hospitality</span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 text-sm rounded-lg">Residential</span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 text-sm rounded-lg">Tourism</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="section-label">Overview</span>
              <h2 className="section-heading mt-4">The Opportunity</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                The Niagara Falls Gateway Development represents a rare opportunity to create a landmark mixed-use destination at one of the world's most recognizable tourism locations. Situated near the Rainbow Bridge, this development is positioned to transform the arrival experience for millions of annual visitors.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                The proposed development concept includes a high-end hotel component, residential units with possible timeshare or ownership opportunities, retail amenities, public realm improvements, and tourism-serving uses designed to extend visitor stays and enhance the economic impact of Niagara's tourism market.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                The site is subject to a land assembly involving Dolphin Group-held properties on Hiram Street and related lands involving NFBC and Niagara Region, all subject to agreements and approvals.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-[#f5f3f0] rounded-2xl p-8">
                <h3 className="text-lg font-bold text-[#0a1628] mb-4">Key Highlights</h3>
                <ul className="space-y-3">
                  {[
                    'Strategic gateway location near Rainbow Bridge',
                    'Proposed mixed-use concept: hotel, residential, retail',
                    'Subject to municipal planning approvals',
                    'Near major Niagara Falls tourism attractions',
                    'Environmental work completed, subject to updated due diligence',
                    'Prior traffic study indicated ~300-unit development potential',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#2d8bb4] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Location */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Location</span>
            <h2 className="section-heading mt-4">Strategic Position</h2>
            <p className="section-subheading mx-auto mt-6">
              The development site is positioned near key streets including Hiram Street, Blondin Avenue, Falls Avenue, Bender Street, and Ontario Avenue — forming a gateway district adjacent to the Rainbow Bridge.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Rainbow Bridge', dist: '< 500m', desc: 'Direct pedestrian access to the Rainbow Bridge international crossing' },
              { title: 'Fallsview Area', dist: '< 1km', desc: ' proximity to the Fallsview tourist district and casino' },
              { title: ' Clifton Hill', dist: '< 1.5km', desc: 'Walking distance to Clifton Hill entertainment district' },
              { title: 'WEGMTA', dist: '< 2km', desc: 'Convenient access to the Niagara Falls, ON terminal' },
              { title: 'QEW Highway', dist: '< 3km', desc: 'Quick access to the Queen Elizabeth Way for regional connectivity' },
              { title: 'US Border', dist: '< 5km', desc: 'Proximity to multiple US border crossings' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg card-hover">
                <div className="text-3xl font-bold text-[#2d8bb4] mb-2">{item.dist}</div>
                <h3 className="text-lg font-bold text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Land Assembly */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://i.postimg.cc/YCst37wm/Screenshot-2026-05-11-at-12-24-44-PM.png" alt="Aerial view" className="rounded-2xl shadow-2xl" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="section-label">Land Assembly</span>
              <h2 className="section-heading mt-4">Site Configuration</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                The land assembly includes Dolphin Group-held properties on Hiram Street and related lands involving NFBC and Niagara Region, subject to agreements and approvals.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                The site configuration presents a unique opportunity to create a cohesive gateway development that transforms the arrival experience for visitors entering Niagara Falls from the United States via the Rainbow Bridge.
              </p>
              <div className="mt-6 p-6 bg-[#f5f3f0] rounded-xl">
                <h4 className="font-semibold text-[#0a1628] mb-2">Street Frontages</h4>
                <div className="flex flex-wrap gap-2">
                  {['Hiram Street', 'Blondin Avenue', 'Falls Avenue', 'Bender Street', 'Ontario Avenue'].map((street) => (
                    <span key={street} className="px-3 py-1 bg-[#1e5a7f]/10 text-[#1e5a7f] text-sm rounded-full">{street}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Concept */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label text-[#4aa8d1]">Proposed Concept</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">Mixed-Use Development Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Hotel Component', desc: 'High-end hospitality designed to serve the millions of annual visitors to Niagara Falls, with full amenities and tourist-facing uses.' },
              { title: 'Residential Units', desc: 'Condominium or apartment units with potential timeshare or ownership structures, offering permanent or flexible occupancy options.' },
              { title: 'Retail & Dining', desc: 'Ground-floor retail and dining spaces that activate the public realm and serve both visitors and residents.' },
              { title: 'Public Realm', desc: 'Streetscape improvements, pedestrian connections, and public spaces that enhance the gateway arrival experience.' },
              { title: 'Tourism Amenities', desc: 'Uses designed to serve tourism demand — potentially including attractions, tours, or entertainment amenities.' },
              { title: 'Parking & Services', desc: 'Integrated parking and building services to support the operational needs of the development and its visitors.' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planning Context */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="section-label">Planning</span>
              <h2 className="section-heading mt-4">Planning Context</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                The Gateway Development site is subject to municipal planning processes. A prior traffic study indicated that a development of approximately 300 units could be appropriate for the location, subject to updated due diligence and municipal review.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                Environmental due diligence has been completed on portions of the site, subject to standard updates and confirmatory work as the project advances.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                All development concepts, densities, and timelines are preliminary and subject to municipal approvals, partner agreements, market conditions, and applicable regulations.
              </p>
            </div>
            <div>
              <span className="section-label">Supporting Studies</span>
              <h2 className="section-heading mt-4">Due Diligence Materials</h2>
              <div className="space-y-4 mt-6">
                {[
                  { title: 'Traffic Impact Study', status: 'Prior study completed (subject to update)', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
                  { title: 'Environmental Due Diligence', status: 'Phase I/II completed on portions', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                  { title: 'Market Analysis', status: 'Ongoing market assessment', icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
                  { title: 'Planning Application', status: 'Not yet submitted', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-[#f5f3f0] rounded-xl">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0a1628]">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">Visualization</span>
            <h2 className="section-heading mt-4">Concept Gallery</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: 'https://i.postimg.cc/GpTdgfc7/Screenshot-2026-05-11-at-12-25-07-PM.png', alt: 'Concept rendering 1' },
              { src: 'https://i.postimg.cc/CKnSr2Fc/Screenshot-2026-05-11-at-12-25-21-PM.png', alt: 'Concept rendering 2' },
              { src: 'https://i.postimg.cc/V6y1xF6K/Screenshot-2026-05-11-at-12-25-37-PM.png', alt: 'Concept rendering 3' },
              { src: 'https://i.postimg.cc/pTNxwBTq/Screenshot-2026-05-11-at-12-25-49-PM.png', alt: 'Concept rendering 4' },
            ].map((img, i) => (
              <a key={i} href={img.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <img src={img.src} alt={img.alt} className="w-full h-64 md:h-80 object-cover" />
              </a>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">Click any image to view full size. Concept renderings and aerial views of the proposed Niagara Falls Gateway Development.</p>
        </div>
      </section>

      {/* Investment Opportunity */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label text-[#4aa8d1]">Investment</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">Partnership Opportunity</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Dolphin Group is seeking development partners, investors, and strategic collaborators who can bring resources, expertise, approvals strategy, and execution capability to this landmark opportunity.
              </p>
              <p className="text-white/70 text-lg leading-relaxed">
                Dolphin Group can act as a catalyst or silent partner while a qualified developer leads the development process. We welcome inquiries from developers, REITs, hotel operators, and institutional investors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link to="/investment" className="btn-primary text-center">View Investment Details</Link>
                <Link to="/contact" className="btn-secondary text-center">Contact Us</Link>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h4 className="text-lg font-bold text-white mb-6">Ready to Learn More?</h4>
              <ul className="space-y-4">
                {[
                  'Request our investment information package',
                  'Schedule a confidential discussion',
                  'Submit a partnership inquiry',
                  'Request concept renderings and financials',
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
              <h4 className="font-semibold text-[#0a1628] mb-2">Important Disclaimer</h4>
              <p className="text-gray-600 text-sm">
                All concepts, renderings, uses, approvals, densities, and timelines described on this page are preliminary and subject to due diligence, municipal approvals, partner agreements, market conditions, and applicable regulations. Nothing on this page constitutes a commitment, guarantee, or binding offer. The prior traffic study indicating ~300-unit potential should be subject to updated due diligence. Environmental work completed on portions of the site is subject to confirmatory assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}