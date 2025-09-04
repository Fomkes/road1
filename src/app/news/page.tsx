import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, User, Tag, ArrowRight, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export const metadata: Metadata = {
  title: 'Dubai Roads News & Updates | Latest Infrastructure Developments',
  description: 'Stay informed with the latest developments in Dubai\'s road infrastructure, traffic updates, policy changes, and upcoming projects from official sources.',
  keywords: 'Dubai roads news, infrastructure updates, traffic announcements, RTA news, road construction Dubai',
  openGraph: {
    title: 'Dubai Roads News & Updates | Latest Infrastructure Developments',
    description: 'Stay informed with the latest developments in Dubai\'s road infrastructure, traffic updates, policy changes, and upcoming projects from official sources.',
    type: 'article'
  }
}

export default function NewsAndUpdatesPage() {
  const featuredNews = [
    {
      id: 1,
      title: "New Speed Cameras Installed on Sheikh Zayed Road",
      excerpt: "Advanced AI-powered speed detection systems deployed across 15 strategic locations to enhance road safety and traffic compliance.",
      content: "Dubai's Road and Transport Authority (RTA) has successfully installed 15 new state-of-the-art speed cameras along Sheikh Zayed Road, marking a significant milestone in the emirate's commitment to road safety. These advanced systems utilize artificial intelligence and machine learning algorithms to detect speeding violations with unprecedented accuracy. The cameras are strategically positioned at high-traffic zones where speed-related incidents have historically occurred. According to RTA officials, the new technology can distinguish between different vehicle types and adjust monitoring parameters accordingly. Initial data shows a 30% reduction in speeding violations in pilot areas. The cameras are part of Dubai's broader Smart City initiative, integrating with the existing traffic management system to provide real-time data analytics. Motorists are advised to maintain speed limits as the cameras become fully operational by the end of January 2024.",
      category: "Traffic Safety",
      date: "January 15, 2024",
      author: "Sarah Ahmed",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop",
      externalUrl: "https://www.rta.ae/wps/portal/rta/ae/home/news",
      featured: true
    },
    {
      id: 2,
      title: "Dubai Metro Integration with Road Network Expansion",
      excerpt: "Major infrastructure project connects metro stations with enhanced road access, improving multimodal transportation efficiency.",
      content: "Dubai's ambitious metro-road integration project has reached a major milestone with the completion of Phase 1 connecting five metro stations to enhanced road networks. The project, valued at AED 2.8 billion, includes dedicated bus lanes, improved pedestrian walkways, and smart traffic signals that prioritize public transport. The integration covers key stations along the Red and Green lines, with particular focus on high-density areas like Business Bay and DIFC. New road connections include grade-separated interchanges that reduce congestion while maintaining smooth traffic flow. The RTA reports that the integration has already improved journey times by an average of 20% for commuters using combined metro-road transport. Advanced passenger information systems provide real-time updates across all connected transport modes. The project demonstrates Dubai's commitment to sustainable transportation solutions and supports the UAE's Net Zero 2050 initiative.",
      category: "Infrastructure",
      date: "December 28, 2023",
      author: "Mohammed Al-Rashid",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop",
      externalUrl: "https://gulfnews.com/uae/transport",
      featured: true
    }
  ];

  const regularNews = [
    {
      id: 3,
      title: "Smart Traffic Light Systems Reduce Congestion by 25%",
      excerpt: "AI-powered traffic management achieves significant improvements in traffic flow across major Dubai corridors.",
      category: "Technology",
      date: "November 20, 2023",
      author: "Dr. Fatima Hassan",
      readTime: "2 min read",
      externalUrl: "https://www.rta.ae/wps/portal/rta/ae/home/news"
    },
    {
      id: 4,
      title: "Sustainable Road Materials Pilot Program Launches",
      excerpt: "Innovative eco-friendly asphalt and construction materials tested on select Dubai road segments.",
      category: "Sustainability",
      date: "October 12, 2023",
      author: "Ahmed Al-Mansouri",
      readTime: "3 min read",
      externalUrl: "https://u.ae/en/about-the-uae/digital-uae"
    },
    {
      id: 5,
      title: "New Emergency Response Protocol Enhances Road Safety",
      excerpt: "Coordinated approach between RTA, Dubai Police, and emergency services reduces incident response times.",
      category: "Safety",
      date: "September 30, 2023",
      author: "Captain Khalid Ibrahim",
      readTime: "2 min read",
      externalUrl: "https://www.dubaipolice.gov.ae"
    },
    {
      id: 6,
      title: "Road Quality Assessment Program Shows 95% Satisfaction",
      excerpt: "Annual survey reveals high public satisfaction with Dubai's road infrastructure maintenance and development.",
      category: "Reports",
      date: "September 15, 2023",
      author: "Research Team",
      readTime: "4 min read",
      externalUrl: "https://www.dubaipulse.gov.ae"
    }
  ];

  const categories = [
    { name: "Infrastructure", count: 12 },
    { name: "Traffic Safety", count: 8 },
    { name: "Technology", count: 15 },
    { name: "Sustainability", count: 6 },
    { name: "Policy Updates", count: 9 },
    { name: "Reports", count: 11 }
  ];

  const latestUpdates = [
    {
      title: "Traffic Advisory: Al Khail Road Maintenance",
      date: "2 hours ago",
      urgent: true,
      url: "https://www.rta.ae"
    },
    {
      title: "New Parking Regulations in Business Bay",
      date: "1 day ago",
      urgent: false,
      url: "/traffic-rules"
    },
    {
      title: "Speed Limit Changes on Dubai-Al Ain Road",
      date: "3 days ago",
      urgent: true,
      url: "/about-roads"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Breadcrumb Navigation */}
      <div className="border-b border-border bg-card pt-24">
        <div className="container py-4">
          <nav className="flex text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground font-medium">News & Updates</span>
          </nav>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Page Header */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">
                Dubai Roads News & Updates: Latest Infrastructure Developments
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Stay informed with the latest developments in Dubai's road infrastructure, traffic updates, 
                policy changes, and upcoming projects from official sources and industry experts.
              </p>
            </div>

            {/* Featured News */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">Recent Developments</h2>
              <div className="space-y-8">
                {featuredNews.map((article) => (
                  <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img 
                          src={article.image} 
                          alt={`${article.title} - Dubai road infrastructure news`}
                          className="w-full h-48 md:h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <CardHeader className="p-0 mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{article.category}</Badge>
                            {article.featured && (
                              <Badge className="bg-badge-new-bg text-badge-new-text">Featured</Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl mb-2 hover:text-primary transition-colors">
                            <a 
                              href={article.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              {article.title}
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </CardTitle>
                          <CardDescription className="text-base">
                            {article.excerpt}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {article.date}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {article.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {article.readTime}
                            </div>
                          </div>
                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {article.content.substring(0, 200)}...
                          </p>
                          <a 
                            href={article.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                          >
                            Read Full Article <ExternalLink className="w-4 h-4" />
                          </a>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Project Updates */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">Project Updates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regularNews.map((article) => (
                  <Card key={article.id} className="hover:shadow-md transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{article.category}</Badge>
                      </div>
                      <CardTitle className="text-lg hover:text-primary transition-colors">
                        <a 
                          href={article.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          {article.title}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </CardTitle>
                      <CardDescription>
                        {article.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {article.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {article.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {article.readTime}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Traffic Announcements */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">Traffic Announcements</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h3 className="font-semibold text-yellow-800 mb-1">
                          Temporary Lane Closure - Sheikh Mohammed Bin Rashid Boulevard
                        </h3>
                        <p className="text-yellow-700 text-sm mb-2">
                          Single lane closure for infrastructure maintenance from January 20-25, 2024. 
                          Expect moderate delays during peak hours.
                        </p>
                        <span className="text-xs text-yellow-600">Valid until: January 25, 2024</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h3 className="font-semibold text-blue-800 mb-1">
                          New Traffic Signal Installation - Al Wasl Road Junction
                        </h3>
                        <p className="text-blue-700 text-sm mb-2">
                          Smart traffic signals now operational at Al Wasl Road and 2nd December Street intersection. 
                          Improved traffic flow expected during peak hours.
                        </p>
                        <span className="text-xs text-blue-600">Effective: January 15, 2024</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Policy Changes */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">Policy Changes</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">
                      Updated Parking Regulations in Downtown Dubai
                    </h3>
                    <p className="text-muted-foreground mb-3">
                      New parking time limits and fee structure implemented to improve traffic circulation 
                      and reduce congestion in high-density commercial areas.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Effective: February 1, 2024</span>
                      <Link 
                        href="/traffic-rules" 
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        View Details <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">
                      Enhanced Safety Regulations for Construction Zones
                    </h3>
                    <p className="text-muted-foreground mb-3">
                      Stricter speed limits and increased penalties for violations in active construction 
                      areas to protect workers and improve overall road safety.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Effective: January 10, 2024</span>
                      <Link 
                        href="/about-roads" 
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        Learn More <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Upcoming Events */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">Upcoming Events</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge>Conference</Badge>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      <a 
                        href="https://www.worldtradecenter.ae/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                      >
                        Dubai Smart Transportation Summit 2024
                      </a>
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Annual conference featuring latest innovations in transportation technology, 
                      infrastructure development, and sustainable mobility solutions.
                    </p>
                    <div className="text-sm text-muted-foreground">
                      <div>📅 March 15-17, 2024</div>
                      <div>📍 Dubai World Trade Centre</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">Public Consultation</Badge>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      <Link 
                        href="/contact" 
                        className="hover:text-primary transition-colors"
                      >
                        Community Feedback Session: Al Khail Road Expansion
                      </Link>
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Public consultation meeting for the proposed Al Khail Road expansion project. 
                      Community input welcomed on design and implementation plans.
                    </p>
                    <div className="text-sm text-muted-foreground">
                      <div>📅 February 10, 2024</div>
                      <div>📍 Al Barsha Community Center</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Navigation Links Instead of Pagination */}
            <div className="flex justify-between items-center pt-8">
              <Link 
                href="/future-projects"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                ← Future Road Projects
              </Link>
              <Link 
                href="/contact"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                Contact Us for Updates →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stay Updated</CardTitle>
                <CardDescription>
                  Get the latest Dubai roads news delivered to your inbox weekly.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input placeholder="Enter your email" type="email" />
                <Button className="w-full" asChild>
                  <Link href="/contact">Subscribe to Newsletter</Link>
                </Button>
                <p className="text-xs text-muted-foreground">
                  Unsubscribe anytime. Privacy policy applies.
                </p>
              </CardContent>
            </Card>

            {/* Latest Updates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Latest Updates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {latestUpdates.map((update, index) => (
                  <div key={index} className="border-b border-border last:border-0 pb-3 last:pb-0">
                    <div className="flex items-start gap-2">
                      {update.urgent && (
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      )}
                      <div className="flex-1">
                        <h4 className="text-sm font-medium leading-tight mb-1">
                          {update.url.startsWith('http') ? (
                            <a 
                              href={update.url}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="hover:text-primary transition-colors"
                            >
                              {update.title}
                            </a>
                          ) : (
                            <Link 
                              href={update.url}
                              className="hover:text-primary transition-colors"
                            >
                              {update.title}
                            </Link>
                          )}
                        </h4>
                        <p className="text-xs text-muted-foreground">{update.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/traffic-rules" className="text-sm text-primary hover:underline">
                  View all traffic updates →
                </Link>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Browse by Topic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Link 
                      href="/future-projects"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Infrastructure Projects
                    </Link>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      12
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link 
                      href="/traffic-rules"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Traffic Safety Updates
                    </Link>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      8
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <a 
                      href="https://www.rta.ae/wps/portal/rta/ae/home/news"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Technology & Innovation
                    </a>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      15
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link 
                      href="/quality-standards"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Sustainability Initiatives
                    </Link>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      6
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <a 
                      href="https://u.ae/en/about-the-uae/digital-uae"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Policy Updates
                    </a>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      9
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link 
                      href="/about-roads"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      Infrastructure Reports
                    </Link>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      11
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* External Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Official Sources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a 
                  href="https://www.rta.ae" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  RTA Official Website <ExternalLink className="w-3 h-3" />
                </a>
                <a 
                  href="https://gulfnews.com/uae/transport" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  Gulf News Transport <ExternalLink className="w-3 h-3" />
                </a>
                <a 
                  href="https://www.emirates247.com/news/emirates/transport" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  Emirates 24/7 Transport <ExternalLink className="w-3 h-3" />
                </a>
                <Separator className="my-3" />
                <div className="space-y-2">
                  <Link href="/future-projects" className="block text-sm hover:text-primary transition-colors">
                    Future Road Projects →
                  </Link>
                  <Link href="/about-roads" className="block text-sm hover:text-primary transition-colors">
                    About Dubai Roads →
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}