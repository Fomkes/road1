import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/30">
        <div className="relative px-6 py-16 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-display font-800 tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Overview of Dubai's Road Quality: Comfort and Safety for Drivers
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
              Discover comprehensive insights into Dubai's world-class road infrastructure, safety standards, and ongoing developments. From traffic regulations to future smart city projects, explore how Dubai maintains its position as a leader in urban transportation excellence.
            </p>
            <h2 className="mt-12 text-2xl font-display font-800 text-foreground">
              Your Complete Guide to Dubai's Transportation Infrastructure
            </h2>
          </div>
          
          {/* Hero Image */}
          <div className="mt-16 relative">
            <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-aerial-view-of-dubai%27s-mo-f934a254-20250904123111.jpg"
                alt="Modern Dubai highway with iconic skyline featuring Burj Khalifa and contemporary architecture"
                className="w-full h-full object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Statistics Strip */}
      <section className="bg-card border-y border-border">
        <div className="px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div className="text-center">
                <div className="text-3xl font-display font-800 text-foreground">4,500+</div>
                <div className="mt-2 text-sm text-muted-foreground">Kilometers of Highways</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-800 text-foreground">9.2/10</div>
                <div className="mt-2 text-sm text-muted-foreground">Average Road Quality Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-800 text-foreground">150+</div>
                <div className="mt-2 text-sm text-muted-foreground">RTA Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-800 text-foreground">99.8%</div>
                <div className="mt-2 text-sm text-muted-foreground">Road Network Availability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Previews Grid */}
      <section className="px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-800 text-foreground">
              Explore Dubai's Road Infrastructure
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Comprehensive guides covering every aspect of Dubai's transportation system
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* About Roads Card */}
            <Link href="/about-roads" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/dubai%27s-advanced-multi-lane-highway-in-df0093bf-20250904123123.jpg"
                    alt="Dubai's advanced road infrastructure showcasing multi-lane highways and modern urban planning"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    About Dubai Roads
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Learn about Dubai's extensive road network, infrastructure development history, and the engineering excellence behind the emirate's world-class transportation system.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Learn More
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>

            {/* Quality & Standards Card */}
            <Link href="/quality-standards" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/high-quality-road-surface-construction-i-cee7771d-20250904123137.jpg"
                    alt="High-quality road surface construction in Dubai demonstrating superior materials and engineering standards"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    Quality & Standards
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Discover the rigorous quality standards, construction materials, and maintenance protocols that ensure Dubai's roads meet international excellence benchmarks.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Explore Standards
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>

            {/* Traffic Rules Card */}
            <Link href="/traffic-rules" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/dubai-traffic-signals-and-road-signage-d-9860957b-20250904123153.jpg"
                    alt="Dubai traffic signals and road signage demonstrating clear traffic management and safety protocols"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    Traffic Rules & Safety
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Complete guide to Dubai's traffic regulations, safety requirements, and driving guidelines. Stay informed about speed limits, penalties, and road etiquette.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    View Rules
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>

            {/* Future Projects Card */}
            <Link href="/future-projects" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/futuristic-dubai-urban-planning-model-sh-dd3347e8-20250904123208.jpg"
                    alt="Futuristic Dubai urban planning model showcasing upcoming smart city transportation developments"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    Future Projects
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Explore upcoming infrastructure developments, smart city initiatives, and innovative transportation solutions planned for Dubai's continued growth and modernization.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Discover Projects
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>

            {/* Tourist Routes Card */}
            <Link href="/tourist-routes" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/scenic-dubai-coastal-road-with-palm-tree-a89d1638-20250904123220.jpg"
                    alt="Scenic Dubai coastal road with palm trees and modern cityscape perfect for tourist driving routes"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    Tourist Routes
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Discover the most scenic and convenient driving routes for tourists. From coastal drives to downtown circuits, explore Dubai's attractions via its premium road network.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Plan Routes
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>

            {/* News Card */}
            <Link href="/news" className="group">
              <article className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/dubai-road-construction-and-infrastructu-0448ecea-20250904123231.jpg"
                    alt="Dubai road construction and infrastructure development news with modern equipment and planning"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-700 text-foreground group-hover:text-primary transition-colors">
                    News & Updates
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Stay updated with the latest news about Dubai's road infrastructure, construction projects, traffic updates, and transportation policy changes from official sources.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Read News
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </article>
            </Link>
          </div>
        </div>
      </section>

      {/* Authority Sources Section */}
      <section className="bg-secondary/50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-display font-800 text-foreground mb-8">
            Official Sources & Authority Information
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="https://www.rta.ae"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-lg border border-border bg-card p-6 transition-colors hover:bg-accent"
            >
              <span className="font-medium text-foreground">Dubai RTA Official Website</span>
              <ExternalLink className="ml-2 h-4 w-4 text-muted-foreground" />
            </a>
            <a
              href="https://u.ae"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-lg border border-border bg-card p-6 transition-colors hover:bg-accent"
            >
              <span className="font-medium text-foreground">UAE Government Portal</span>
              <ExternalLink className="ml-2 h-4 w-4 text-muted-foreground" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}