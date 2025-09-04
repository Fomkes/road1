import Link from 'next/link'
import { Calendar, MapPin, Clock, ExternalLink, ArrowRight, CheckCircle, Building2, Zap, Leaf } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

const projects = [
  {
    id: 1,
    name: "Dubai-Al Ain Highway Expansion",
    description: "Major expansion of the E66 highway to 8 lanes with smart traffic management systems",
    budget: "AED 2.8 billion",
    timeline: "2024-2027",
    completion: "Q2 2027",
    progress: 25,
    status: "In Progress",
    category: "Highway",
    features: ["8-lane expansion", "Smart traffic lights", "Emergency response systems"],
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Sheikh Mohammed bin Rashid Boulevard Extension",
    description: "New 12km boulevard connecting Downtown Dubai to Dubai South with dedicated cycling lanes",
    budget: "AED 1.5 billion",
    timeline: "2024-2026",
    completion: "Q4 2026",
    progress: 40,
    status: "In Progress",
    category: "Boulevard",
    features: ["Dedicated cycling lanes", "Electric bus corridors", "Smart lighting"],
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Dubai Creek Harbour Bridge",
    description: "Revolutionary cable-stayed bridge with integrated hyperloop stations",
    budget: "AED 3.2 billion",
    timeline: "2025-2029",
    completion: "Q1 2029",
    progress: 10,
    status: "Planning",
    category: "Bridge",
    features: ["Hyperloop integration", "Pedestrian walkways", "Observation deck"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Al Khail Road Smart Corridor",
    description: "Complete digitalization of Al Khail Road with AI-powered traffic optimization",
    budget: "AED 800 million",
    timeline: "2024-2025",
    completion: "Q3 2025",
    progress: 60,
    status: "In Progress",
    category: "Smart Systems",
    features: ["AI traffic optimization", "Dynamic toll pricing", "Autonomous vehicle lanes"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  }
]

const smartSystems = [
  {
    title: "AI Traffic Management",
    description: "Machine learning algorithms to predict and prevent traffic congestion",
    implementation: "2025"
  },
  {
    title: "Dynamic Road Pricing",
    description: "Smart toll systems that adjust based on real-time traffic conditions",
    implementation: "2026"
  },
  {
    title: "Connected Vehicle Network",
    description: "Infrastructure supporting vehicle-to-infrastructure communication",
    implementation: "2027"
  },
  {
    title: "Predictive Maintenance",
    description: "IoT sensors monitoring road conditions for proactive maintenance",
    implementation: "2025"
  }
]

const sustainabilityInitiatives = [
  {
    title: "Solar-Powered Highway Lighting",
    description: "100% renewable energy for all new highway lighting systems",
    target: "All new projects by 2025"
  },
  {
    title: "Electric Vehicle Charging Network",
    description: "Comprehensive EV charging infrastructure along major corridors",
    target: "500 stations by 2026"
  },
  {
    title: "Green Construction Materials",
    description: "Use of recycled materials and sustainable construction practices",
    target: "50% recycled content by 2027"
  },
  {
    title: "Carbon Neutral Operations",
    description: "Net-zero carbon emissions from all road operations and maintenance",
    target: "Achieved by 2030"
  }
]

export default function FutureProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">Future Projects</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
            Future Road Projects in Dubai: Smart City Transportation Vision
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Discover Dubai's ambitious roadmap to become the world's smartest city through revolutionary infrastructure projects, 
            cutting-edge technology integration, and sustainable transportation solutions planned through 2030.
          </p>
        </div>

        {/* Project Timeline Overview */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-display font-bold mb-4">2024-2030 Development Timeline</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div className="text-sm text-muted-foreground">Major Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">AED 12B</div>
                <div className="text-sm text-muted-foreground">Total Investment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">500km</div>
                <div className="text-sm text-muted-foreground">New Roads</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">100%</div>
                <div className="text-sm text-muted-foreground">Smart Integration</div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Highway Projects */}
        <section className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8 flex items-center">
            <Building2 className="mr-3 text-blue-600" size={32} />
            Upcoming Highway Projects
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video bg-gradient-to-r from-blue-100 to-gray-100">
                  <img
                    src={project.image}
                    alt={`${project.name} - Dubai infrastructure project visualization`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                    <Badge variant={project.status === 'In Progress' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-muted-foreground">Budget:</span>
                        <p className="font-semibold">{project.budget}</p>
                      </div>
                      <div>
                        <span className="font-medium text-muted-foreground">Completion:</span>
                        <p className="font-semibold">{project.completion}</p>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Key Features:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Additional Major Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={16} />
                <div>
                  <h4 className="font-medium">Dubai-Sharjah Express Tunnel</h4>
                  <p className="text-sm text-muted-foreground">15km underwater tunnel - AED 5.2B - 2026-2030</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={16} />
                <div>
                  <h4 className="font-medium">Emirates Road Expansion Phase 3</h4>
                  <p className="text-sm text-muted-foreground">6-lane upgrade - AED 1.8B - 2025-2028</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={16} />
                <div>
                  <h4 className="font-medium">Business Bay Interchange Upgrade</h4>
                  <p className="text-sm text-muted-foreground">Multi-level interchange - AED 900M - 2024-2026</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Traffic Systems */}
        <section className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8 flex items-center">
            <Zap className="mr-3 text-yellow-600" size={32} />
            Smart Traffic Systems
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {smartSystems.map((system, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{system.title}</CardTitle>
                    <Badge variant="outline">{system.implementation}</Badge>
                  </div>
                  <CardDescription>{system.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Dubai Traffic Command Center 2.0</h3>
            <p className="text-muted-foreground mb-4">
              The next-generation traffic management system will integrate AI, IoT sensors, and real-time data analytics 
              to create the world's most advanced urban traffic control system. Expected to reduce commute times by 30% 
              and eliminate traffic congestion by 2028.
            </p>
            <div className="flex items-center text-sm text-blue-600">
              <Calendar className="mr-2" size={16} />
              Launch: Q1 2025 | Budget: AED 450 million
            </div>
          </div>
        </section>

        {/* Sustainable Transportation */}
        <section className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8 flex items-center">
            <Leaf className="mr-3 text-green-600" size={32} />
            Sustainable Transportation
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sustainabilityInitiatives.map((initiative, index) => (
              <Card key={index} className="border-green-200 hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-green-800">{initiative.title}</CardTitle>
                  <CardDescription>{initiative.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-green-600">
                    <Clock className="mr-2" size={16} />
                    Target: {initiative.target}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 2030 Vision Implementation */}
        <section className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8">2030 Vision Implementation</h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6">Dubai Urban Plan 2040 Transportation Goals</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">80%</span>
                </div>
                <h4 className="font-semibold mb-2">Public & Shared Transport</h4>
                <p className="text-sm text-muted-foreground">Target percentage of all trips by 2030</p>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">25%</span>
                </div>
                <h4 className="font-semibold mb-2">Travel Time Reduction</h4>
                <p className="text-sm text-muted-foreground">Average commute time improvement</p>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">100%</span>
                </div>
                <h4 className="font-semibold mb-2">Smart Integration</h4>
                <p className="text-sm text-muted-foreground">Connected infrastructure coverage</p>
              </div>
            </div>

            <div className="border-t border-white/20 pt-6">
              <h4 className="font-semibold mb-4">Major Milestones & Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Badge className="mr-3">2025</Badge>
                  <span>Complete Phase 1 of Smart Traffic System rollout</span>
                </div>
                <div className="flex items-center">
                  <Badge className="mr-3">2027</Badge>
                  <span>Launch autonomous vehicle corridors on major highways</span>
                </div>
                <div className="flex items-center">
                  <Badge className="mr-3">2028</Badge>
                  <span>Achieve 50% reduction in traffic-related carbon emissions</span>
                </div>
                <div className="flex items-center">
                  <Badge className="mr-3">2030</Badge>
                  <span>Complete transformation to fully integrated smart city transport</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation & Technology */}
        <section className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8">Innovation & Technology</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-xl text-orange-800">Hyperloop Integration</CardTitle>
                <CardDescription>
                  Dubai-Abu Dhabi hyperloop system with integrated road network connections, 
                  reducing travel time to 12 minutes and supporting 10,000 passengers per hour.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Expected Launch:</span>
                    <span className="font-semibold">2029</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investment:</span>
                    <span className="font-semibold">AED 20 billion</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Speed:</span>
                    <span className="font-semibold">1,080 km/h</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="text-xl text-purple-800">Flying Car Infrastructure</CardTitle>
                <CardDescription>
                  Vertiports and air traffic management systems for urban air mobility, 
                  with integrated landing zones connected to major road networks.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Pilot Program:</span>
                    <span className="font-semibold">2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Full Deployment:</span>
                    <span className="font-semibold">2030</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vertiports:</span>
                    <span className="font-semibold">50 locations</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Related Links & External Resources */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold mb-6">Learn More</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Internal Resources</h3>
              <div className="space-y-3">
                <Link 
                  href="/about-roads" 
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ArrowRight size={16} className="mr-2" />
                  Dubai Roads Overview & Current Infrastructure
                </Link>
                <Link 
                  href="/quality-standards" 
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ArrowRight size={16} className="mr-2" />
                  Road Quality Standards & Construction Guidelines
                </Link>
                <Link 
                  href="/news" 
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ArrowRight size={16} className="mr-2" />
                  Latest News & Project Updates
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Official Sources</h3>
              <div className="space-y-3">
                <a 
                  href="https://www.rta.ae/wps/portal/rta/ae/home/news" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" />
                  RTA Dubai Official Announcements
                </a>
                <a 
                  href="https://gulfnews.com/uae/transport" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" />
                  Gulf News Transportation Coverage
                </a>
                <a 
                  href="https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/federal-governments-strategies-and-plans/uae-vision-2071" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" />
                  UAE Vision 2071 Transportation Goals
                </a>
                <a 
                  href="https://www.dubaifuture.ae/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" />
                  Dubai Future Foundation
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8">
          <h2 className="text-2xl font-display font-bold mb-4">
            Stay Updated on Dubai's Infrastructure Development
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Follow the progress of these transformative projects as Dubai builds the future of urban transportation. 
            Get the latest updates on construction milestones, technology integration, and completion timelines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/news" 
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Latest Project News
            </Link>
            <Link 
              href="/contact" 
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Contact for Updates
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}