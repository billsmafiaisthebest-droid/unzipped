import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/experience')({
  head: () => ({
    meta: [
      { title: 'Development Experience | Dolphin Group' },
      { name: 'description', content: 'Dolphin Group\'s development experience spans residential, hospitality, and mixed-use properties in Niagara Falls, Fort Erie, and international markets.' },
    ],
  }),
  component: ExperiencePage,
})

const experiences = [
  {
    id: 'shiva',
    name: 'Shiva Tower',
    location: 'Mombasa, Kenya',
    type: 'Mixed-Use / Multi-Unit',
    completed: 'Completed',
    image: '/shiva-tower.jpg',
    desc: 'A 7-storey multi-unit mixed-use complex featuring residential units and commercial space in a prime waterfront location. This project demonstrates Dolphin Group\'s capability to deliver complex mixed-use developments in international markets.',
    highlights: [
      '7-storey mixed-use development',
      'Prime waterfront location',
      'Residential and commercial components',
      'International development expertise',
    ],
  },
  {
    id: 'dunn',
    name: 'Dunn Gates Condominiums',
    location: 'Niagara Falls, Ontario',
    type: 'Stacked Townhouse Condominiums',
    completed: 'Completed',
    image: '/dunn-gates.jpg',
    desc: '12 stacked townhouse condominiums developed in Niagara Falls, showcasing Dolphin Group\'s commitment to quality residential construction in the local market. This project demonstrates expertise in navigating Ontario development approvals and construction delivery.',
    highlights: [
      '12 stacked townhouse units',
      'Niagara Falls location',
      'Quality residential construction',
      'Ontario development expertise',
    ],
  },
  {
    id: 'rental',
    name: 'Residential Rental Portfolio',
    location: 'Niagara Falls, Ontario',
    type: 'Residential Rentals',
    completed: 'Active',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg',
    desc: 'A portfolio of residential rental properties in Niagara Falls, providing quality housing options for residents and visitors. This portfolio demonstrates Dolphin Group\'s ongoing commitment to the Niagara Falls real estate market and understanding of local rental demand.',
    highlights: [
      'Multiple residential properties',
      'Niagara Falls market presence',
      'Rental property management',
      'Long-term market commitment',
    ],
  },
  {
    id: 'vacation',
    name: 'Vacation Rental Properties',
    location: 'Sherkston Shores, Fort Erie',
    type: 'Vacation Rentals',
    completed: 'Active',
    image: '/sherkston-shores.jpg',
    desc: 'Vacation rental properties serving the Sherkston Shores leisure market, demonstrating Dolphin Group\'s experience in tourism-oriented real estate. This project showcases expertise in short-term rental operations and seasonal market dynamics.',
    highlights: [
      'Tourism-oriented properties',
      'Sherkston Shores location',
      'Short-term rental expertise',
      'Seasonal market experience',
    ],
  },
]

function ExperiencePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" alt="" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label">Our Track Record</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">Development Experience</h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            From landmark mixed-use towers to vacation rental portfolios, Dolphin Group brings decades of real estate experience across residential, hospitality, and destination-oriented developments.
          </p>
        </div>
      </section>

      {/* Experience Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <div 
                key={exp.id} 
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src={exp.image} 
                      alt={exp.name} 
                      className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <span className="px-3 py-1 bg-[#2d8bb4] text-white text-sm font-semibold rounded-full">
                        {exp.type}
                      </span>
                      <span className={`px-3 py-1 ${exp.completed === 'Completed' ? 'bg-green-500' : 'bg-orange-500'} text-white text-sm font-semibold rounded-full`}>
                        {exp.completed}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <svg className="w-5 h-5 text-[#2d8bb4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-500 font-medium">{exp.location}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-4">{exp.name}</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{exp.desc}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {exp.highlights.map((highlight, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#2d8bb4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label text-[#4aa8d1]">Portfolio Summary</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-8">Experience Across Residential, Mixed-Use, and Destination-Oriented Properties</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Mixed-Use', value: '✓' },
              { label: 'Residential', value: '✓' },
              { label: 'Hospitality', value: '✓' },
              { label: 'Vacation Rentals', value: '✓' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2d8bb4] to-[#4aa8d1] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-white font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0a1628] rounded-3xl p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Interested in Partnering with Dolphin Group?</h2>
            <p className="text-white/70 text-xl max-w-2xl mx-auto mb-10">
              Connect with Dolphin Group to explore how our development experience can create value for your next Niagara Falls investment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg">Contact Us</Link>
              <Link to="/gateway" className="btn-secondary text-lg">Gateway Development</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}