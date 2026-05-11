import { createFileRoute, Link } from '@tanstack/react-router'
import { Navigation, Footer } from '~/components/Navigation'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Dolphin Group | Niagara Falls Real Estate Development' },
      { name: 'description', content: 'Dolphin Group is advancing strategic residential, commercial, hospitality, and mixed-use development opportunities in Niagara Falls, Ontario.' },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/70 via-[#0a1628]/50 to-[#0a1628]/80 z-10" />
        <div className="absolute inset-0 bg-[#0a1628]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" 
            alt="Niagara Falls aerial view" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <span className="inline-block text-[#4aa8d1] font-semibold text-sm uppercase tracking-widest mb-6">Niagara Falls, Ontario</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
            Shaping Landmark Development<br />Opportunities in Niagara Falls
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
            Dolphin Group is advancing strategic residential, commercial, hospitality, and mixed-use development opportunities in one of Canada's most visited destinations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link to="/vision" className="btn-primary text-lg">
              Explore the Vision
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/contact" className="btn-secondary text-lg">
              Contact Dolphin Group
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-[#0a1628] -mt-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="stat-card text-center animate-fade-in-up">
              <div className="text-4xl font-bold text-[#4aa8d1] mb-2">14M+</div>
              <div className="text-white/70 text-sm">Annual Visitors to Niagara Falls</div>
            </div>
            <div className="stat-card text-center animate-fade-in-up delay-100">
              <div className="text-4xl font-bold text-[#4aa8d1] mb-2">Gateway</div>
              <div className="text-white/70 text-sm">Strategic Location Near Rainbow Bridge</div>
            </div>
            <div className="stat-card text-center animate-fade-in-up delay-200">
              <div className="text-4xl font-bold text-[#4aa8d1] mb-2">Mixed-Use</div>
              <div className="text-white/70 text-sm">Hotel, Residential & Commercial Vision</div>
            </div>
            <div className="stat-card text-center animate-fade-in-up delay-300">
              <div className="text-4xl font-bold text-[#4aa8d1] mb-2">Tourism</div>
              <div className="text-white/70 text-sm">Destination-Oriented Development</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Niagara Falls */}
      <section className="py-24 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">Why Niagara Falls</span>
            <h2 className="section-heading mt-4">A World-Class Destination Opportunity</h2>
            <p className="section-subheading mx-auto mt-6">
              Niagara Falls is one of the most recognizable natural wonders in the world, attracting millions of visitors annually and presenting exceptional mixed-use and hospitality development potential.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Global Tourism Hub', desc: 'Over 14 million annual visitors seeking accommodations, entertainment, and experiences.', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { title: 'Strategic Gateway Location', desc: 'Proximity to the Rainbow Bridge creates a natural arrival experience for international and domestic visitors.', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
              { title: 'Growing Investment Interest', desc: 'Increasing municipal support for tourism-serving developments and infrastructure improvements.', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg card-hover">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1e5a7f] to-[#2d8bb4] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Sections Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">What We Build</span>
            <h2 className="section-heading mt-4">Discover Our Development Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Gateway Vision',
                desc: 'Explore our mixed-use vision for a landmark development opportunity near the Rainbow Bridge.',
                link: '/gateway',
                image: 'https://i.postimg.cc/YCst37wm/Screenshot-2026-05-11-at-12-24-44-PM.png',
                cta: 'Explore Gateway'
              },
              {
                title: 'Investment Opportunity',
                desc: 'Partner with Dolphin Group on strategic Niagara Falls development opportunities.',
                link: '/investment',
                image: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Rainbow_Bridge_from_Niagara_Falls_Observation_Tower.jpeg',
                cta: 'View Opportunities'
              },
              {
                title: 'Development Experience',
                desc: 'From Sherkston Shores to Mombasa — our track record spans residential, hospitality, and mixed-use.',
                link: '/experience',
                image: '/shiva-tower.jpg',
                cta: 'View Experience'
              },
            ].map((item, i) => (
              <Link 
                key={i} 
                to={item.link}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/90 via-[#0a1628]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/70 mb-4">{item.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[#4aa8d1] font-semibold group-hover:gap-4 transition-all">
                    {item.cta}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Investment CTA */}
      <section className="py-24 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/3Falls_Niagara.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label text-[#4aa8d1]">Partnership</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">Ready to Shape the Future of Niagara Falls?</h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-10">
            Dolphin Group is seeking development partners, investors, and strategic collaborators for landmark Niagara Falls opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/investment" className="btn-primary text-lg">
              Investment Opportunity
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/contact" className="btn-secondary text-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}