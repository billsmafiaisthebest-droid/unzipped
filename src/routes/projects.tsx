import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/projects')({
  head: () => ({
    meta: [
      { title: 'Projects | Dolphin Group Niagara Falls Development' },
      { name: 'description', content: 'Explore Dolphin Group\'s development projects including the Niagara Falls Gateway Development, Shiva Tower, Dunn Gates Condominiums, and vacation rental properties.' },
    ],
  }),
  component: ProjectsPage,
})

const projects = [
  {
    id: 'gateway',
    name: 'Niagara Falls Gateway Development',
    location: 'Niagara Falls, Ontario',
    type: 'Mixed-Use / Hospitality',
    status: 'Active Opportunity',
    featured: true,
    desc: 'A landmark mixed-use development opportunity near the Rainbow Bridge, combining hotel, residential, retail, and tourism-serving uses.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg',
    link: '/gateway'
  },
  {
    id: 'shiva',
    name: 'Shiva Tower',
    location: 'Mombasa, Kenya',
    type: 'Mixed-Use / Multi-Unit',
    status: 'Completed',
    featured: false,
    desc: 'A 7-storey multi-unit mixed-use complex featuring residential units and commercial space in a prime waterfront location.',
    image: '/shiva-tower.jpg',
    link: '/experience'
  },
  {
    id: 'dunn',
    name: 'Dunn Gates Condominiums',
    location: 'Niagara Falls, Ontario',
    type: 'Stacked Townhouse Condominiums',
    status: 'Completed',
    featured: false,
    desc: '12 stacked townhouse condominiums developed in Niagara Falls, showcasing commitment to quality residential construction.',
    image: '/dunn-gates.jpg',
    link: '/experience'
  },
  {
    id: 'rental',
    name: 'Residential Rental Portfolio',
    location: 'Niagara Falls, Ontario',
    type: 'Residential Rentals',
    status: 'Active',
    featured: false,
    desc: 'A portfolio of residential rental properties in Niagara Falls, providing quality housing options for residents and visitors.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg',
    link: '/experience'
  },
  {
    id: 'vacation',
    name: 'Vacation Rental Properties',
    location: 'Sherkston Shores, Fort Erie',
    type: 'Vacation Rentals',
    status: 'Active',
    featured: false,
    desc: 'Vacation rental properties serving the Sherkston Shores leisure market, demonstrating experience in tourism-oriented real estate.',
    image: '/sherkston-shores.jpg',
    link: '/experience'
  }
]

function ProjectsPage() {
  const featured = projects.find(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a1628] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Rainbow_Bridge_from_Niagara_Falls_Observation_Tower.jpeg" alt="Rainbow Bridge" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label">Our Portfolio</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">Development Projects</h1>
          <p className="text-xl text-white/70 max-w-3xl leading-relaxed">
            From landmark mixed-use opportunities in Niagara Falls to international development experience, Dolphin Group brings a proven track record across residential, hospitality, and mixed-use sectors.
          </p>
        </div>
      </section>

      {/* Featured Project */}
      {featured && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1 bg-[#2d8bb4]/10 text-[#2d8bb4] text-sm font-semibold rounded-full mb-4">Featured Project</span>
              <h2 className="section-heading">{featured.name}</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                <img src={featured.image} alt={featured.name} className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#2d8bb4] text-white text-sm font-semibold rounded-full">{featured.status}</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-5 h-5 text-[#2d8bb4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-500">{featured.location}</span>
                  <span className="px-3 py-1 bg-[#1e5a7f]/10 text-[#1e5a7f] text-sm rounded-full">{featured.type}</span>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">{featured.desc}</p>
                <Link to={featured.link} className="btn-primary">
                  View Project Details
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Projects */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Development Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {others.map((project) => (
              <Link 
                key={project.id}
                to={project.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                      project.status === 'Completed' ? 'bg-green-500/90 text-white' : 'bg-[#2d8bb4]/90 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0a1628] mb-2 group-hover:text-[#2d8bb4] transition-colors">{project.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {project.location}
                  </div>
                  <span className="inline-block px-3 py-1 bg-[#1e5a7f]/10 text-[#1e5a7f] text-xs font-medium rounded-full">{project.type}</span>
                  <p className="text-gray-600 text-sm mt-4 line-clamp-2">{project.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[#2d8bb4] text-sm font-semibold mt-4 group-hover:gap-4 transition-all">
                    View Details
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Interested in Our Projects?</h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-8">
            Connect with Dolphin Group to explore investment and partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-lg">Contact Us</Link>
            <Link to="/investment" className="btn-secondary text-lg">Investment Opportunity</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}