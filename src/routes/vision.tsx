import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/vision')({
  head: () => ({
    meta: [
      { title: 'Vision | Dolphin Group Niagara Falls' },
      { name: 'description', content: 'Dolphin Group\'s vision for strategic destination development in Niagara Falls — mixed-use, hospitality, residential, and landmark opportunities.' },
    ],
  }),
  component: VisionPage,
})

function VisionPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" alt="Niagara Falls" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label">Our Vision</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">Shaping Niagara's Future</h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            Dolphin Group's vision focuses on creating landmark destination development opportunities that enhance the visitor experience and support the economic vitality of Niagara Falls.
          </p>
        </div>
      </section>

      {/* Core Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Strategic Destination Development</span>
              <h2 className="section-heading mt-4">A Landmark Vision for Niagara Falls</h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                Dolphin Group envisions a mixed-use development that combines a high-end hotel component, residential units, possible timeshare or ownership opportunities, retail amenities, public realm improvements, and tourism-serving uses — all designed to create a memorable arrival experience near the Rainbow Bridge.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                This vision positions Niagara Falls as a year-round destination, extending the visitor experience beyond the falls themselves and creating a compelling reason to stay, shop, dine, and return.
              </p>
            </div>
            <div className="relative">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" alt="Mixed-use development concept" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-[#2d8bb4] to-[#4aa8d1] rounded-2xl -z-10 opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Elements */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Development Pillars</span>
            <h2 className="section-heading mt-4">What We're Building</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Mixed-Use Integration', desc: 'Combining hotel, residential, retail, and amenity spaces into a cohesive destination that serves visitors and residents alike.' },
              { title: 'Gateway Enhancement', desc: 'Creating a memorable arrival experience near the Rainbow Bridge that sets the tone for the Niagara Falls visitor journey.' },
              { title: 'Tourism Support', desc: 'Developing uses that extend visitor stays and enhance the economic impact of Niagara\'s tourism market.' },
              { title: 'Public Realm', desc: 'Integrating public spaces, pedestrian connections, and streetscape improvements that benefit the broader community.' },
              { title: 'Year-Round Activation', desc: 'Ensuring the development serves visitors and locals in all seasons, not just peak summer months.' },
              { title: 'Architectural Ambition', desc: 'Creating a landmark building that becomes an iconic part of the Niagara skyline.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cable Car Vision */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Emirates_Air_Line_towers_24_May_2012.jpg" alt="Aerial view concept" className="rounded-2xl shadow-2xl" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="section-label text-[#4aa8d1]">Forward-Thinking Ideas</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">A Visionary Aerial Connection</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Dolphin Group has explored the concept of a cable car or aerial attraction connecting major visitor points in Niagara Falls — presented as a visionary idea subject to feasibility studies, regulatory approvals, and partner interest.
              </p>
              <p className="text-white/70 text-lg leading-relaxed mt-4">
                Such a system could create a unique, memorable experience while providing an efficient connection between the falls, the gateway district, and surrounding attractions.
              </p>
              <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
                <p className="text-white/50 text-sm italic">
                  Note: The cable car concept is exploratory and subject to feasibility assessments, municipal approvals, and partner agreements. No final designs or commitments have been made.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Our Objectives</span>
            <h2 className="section-heading mt-4">Creating Lasting Impact</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: 'Enhance the Gateway', desc: 'Transform the arrival experience near the Rainbow Bridge into a compelling introduction to Niagara Falls that visitors remember.' },
              { title: 'Support Tourism', desc: 'Develop uses that extend visitor stays, increase tourism spending, and support local employment.' },
              { title: 'Economic Development', desc: 'Contribute to the economic vitality of Niagara Falls through strategic investment and development.' },
              { title: 'Build a Landmark', desc: 'Create an iconic development that becomes a symbol of Niagara Falls\' ambition and opportunity.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0a1628] mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-[#f5f3f0] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
            <svg className="w-6 h-6 text-[#2d8bb4] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-semibold text-[#0a1628] mb-2">Important Notice</h4>
              <p className="text-gray-600 text-sm">
                All concepts, renderings, uses, approvals, densities, and timelines described on this page are preliminary and subject to due diligence, municipal approvals, partner agreements, market conditions, and applicable regulations. The cable car concept is exploratory and subject to feasibility and approvals. Nothing on this page constitutes a commitment or guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Explore This Vision?</h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-8">
            Connect with Dolphin Group to discuss partnership and investment opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-lg">Contact Dolphin Group</Link>
            <Link to="/gateway" className="btn-secondary text-lg">Gateway Development</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}