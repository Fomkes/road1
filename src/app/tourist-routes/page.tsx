import React from 'react';
import { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, MapPin, Car, Star, Camera, Navigation, AlertTriangle, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dubai Tourist Driving Routes | Scenic Roads & Travel Guide',
  description: 'Discover the best driving routes for tourists in Dubai. Scenic coastal drives, downtown circuits, and cultural heritage tours with detailed directions.',
  keywords: 'Dubai tourist routes, scenic drives Dubai, Dubai road trips, Dubai driving guide, tourist attractions Dubai',
  openGraph: {
    title: 'Dubai Tourist Driving Routes | Scenic Roads & Travel Guide',
    description: 'Discover the best driving routes for tourists in Dubai. Scenic coastal drives, downtown circuits, and cultural heritage tours with detailed directions.',
    type: 'article'
  }
}

export default function TouristRoutesPage() {
  const routes = [
    {
      title: "Marina & JBR Coastal Drive",
      difficulty: "Easy",
      time: "45-60 minutes",
      distance: "25 km",
      highlights: ["Dubai Marina", "JBR Beach", "Ain Dubai", "Palm Jumeirah views"],
      bestTime: "Evening (4-7 PM) for sunset views",
      category: "coastal"
    },
    {
      title: "Sheikh Zayed Road Circuit",
      difficulty: "Medium", 
      time: "30-45 minutes",
      distance: "20 km",
      highlights: ["Burj Khalifa", "Dubai Mall", "DIFC", "Emirates Towers"],
      bestTime: "Early morning (6-9 AM) or late evening",
      category: "downtown"
    },
    {
      title: "Dubai Creek Heritage Route",
      difficulty: "Easy",
      time: "2-3 hours",
      distance: "15 km",
      highlights: ["Al Fahidi District", "Dubai Creek", "Gold Souk", "Spice Souk"],
      bestTime: "Morning (9 AM-12 PM) for comfortable walking",
      category: "cultural"
    },
    {
      title: "Al Khawaneej Desert Drive",
      difficulty: "Hard",
      time: "3-4 hours", 
      distance: "80 km",
      highlights: ["Desert landscapes", "Camel farms", "Traditional villages"],
      bestTime: "Early morning (6-10 AM) or late afternoon",
      category: "desert"
    },
    {
      title: "Mall Hopping Circuit",
      difficulty: "Easy",
      time: "Full day",
      distance: "45 km",
      highlights: ["Dubai Mall", "Mall of the Emirates", "Ibn Battuta Mall", "City Walk"],
      bestTime: "Mid-morning (10 AM onwards)",
      category: "shopping"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto px-4 py-8 pt-24 max-w-7xl">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">Tourist Routes</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <header className="mb-8">
              <h1 className="text-4xl font-display font-bold mb-4">Dubai Tourist Driving Routes: Scenic Roads & Must-See Destinations</h1>
              <p className="text-lg text-muted-foreground">
                Explore Dubai's stunning landscapes and iconic attractions through carefully curated driving routes. 
                From coastal drives along pristine beaches to cultural journeys through historic districts, 
                discover the best ways to experience Dubai by road.
              </p>
            </header>

            {/* Route Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {routes.map((route, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{route.title}</CardTitle>
                      <Badge className={getDifficultyColor(route.difficulty)}>
                        {route.difficulty}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {route.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Navigation className="h-4 w-4" />
                        {route.distance}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium mb-1">Highlights:</p>
                        <div className="flex flex-wrap gap-1">
                          {route.highlights.map((highlight, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Star className="h-4 w-4 text-yellow-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Best Time:</p>
                          <p className="text-sm text-muted-foreground">{route.bestTime}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Detailed Route Sections */}
            <section className="space-y-12">
              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Coastal Driving Routes</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground mb-4">
                    Dubai's coastline offers some of the most spectacular driving experiences in the region. 
                    The <strong>Marina to JBR Coastal Drive</strong> stretches along Dubai's pristine beaches, 
                    offering stunning views of the Arabian Gulf and iconic skyline.
                  </p>
                  <div className="bg-accent/50 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Route Details: Marina Coastal Circuit
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Start:</strong> Dubai Marina Metro Station</li>
                      <li><strong>Route:</strong> Marina Walk → JBR Beach Road → Palm Jumeirah Gateway → Sheikh Zayed Road return</li>
                      <li><strong>Duration:</strong> 45-60 minutes (excluding stops)</li>
                      <li><strong>Best Photo Spots:</strong> Ain Dubai viewpoint, JBR Beach promenade, Palm Jumeirah entrance</li>
                      <li><strong>Parking:</strong> Paid parking available at Dubai Marina Mall, JBR Beach, and The Beach mall</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Downtown Circuit</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground mb-4">
                    Experience Dubai's modern architectural marvels on the <strong>Sheikh Zayed Road Circuit</strong>. 
                    This route showcases the city's impressive skyline, including the world's tallest building and 
                    most luxurious shopping destinations.
                  </p>
                  <div className="bg-accent/50 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Car className="h-5 w-5" />
                      Downtown Driving Guide
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Peak Hours:</strong> Avoid 7-9 AM and 5-7 PM for smoother traffic flow</li>
                      <li><strong>Key Stops:</strong> Burj Khalifa area, Dubai Mall, DIFC, Emirates Towers</li>
                      <li><strong>Parking Tips:</strong> Dubai Mall offers 14,000+ spaces; arrive early on weekends</li>
                      <li><strong>Alternative Route:</strong> Use Al Khail Road during peak hours</li>
                      <li><strong>Night Driving:</strong> Spectacular illuminated skyline views after sunset</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Desert Highway Experiences</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground mb-4">
                    Venture beyond the city limits for authentic desert driving experiences. The <strong>Al Khawaneej Desert Route</strong> 
                    offers glimpses of traditional UAE life, camel farms, and expansive desert landscapes just 45 minutes from downtown Dubai.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-yellow-800">
                      <AlertTriangle className="h-5 w-5" />
                      Desert Driving Safety
                    </h4>
                    <ul className="space-y-2 text-sm text-yellow-700">
                      <li>Carry extra water and ensure full fuel tank before departure</li>
                      <li>Check weather conditions and avoid driving during sandstorms</li>
                      <li>Use 4WD vehicles for off-road sections</li>
                      <li>Inform someone of your planned route and expected return time</li>
                      <li>Download offline maps as mobile coverage may be limited</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Shopping & Entertainment Routes</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground mb-4">
                    Dubai's world-class shopping and entertainment venues are connected by excellent road networks. 
                    The <strong>Mall Hopping Circuit</strong> efficiently connects major shopping destinations, 
                    entertainment complexes, and dining districts.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-card border rounded-lg p-4">
                      <h5 className="font-semibold mb-2">Eastern Shopping Route</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Dubai Mall → City Walk</li>
                        <li>• BurJuman → Dubai Festival City</li>
                        <li>• Wafi Mall → Dragon Mart</li>
                      </ul>
                    </div>
                    <div className="bg-card border rounded-lg p-4">
                      <h5 className="font-semibold mb-2">Western Shopping Route</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Mall of the Emirates → Marina Mall</li>
                        <li>• Ibn Battuta Mall → The Beach</li>
                        <li>• Mercato Mall → Madinat Jumeirah</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Cultural Heritage Drives</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground mb-4">
                    Discover Dubai's rich cultural heritage through the <strong>Dubai Creek Heritage Route</strong>. 
                    This journey takes you through historic neighborhoods, traditional souks, and cultural landmarks 
                    that tell the story of Dubai's transformation from fishing village to global metropolis.
                  </p>
                  <div className="bg-accent/50 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Cultural Route Highlights
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium mb-1">Historic Sites:</p>
                        <ul className="space-y-1">
                          <li>• Al Fahidi Historic District</li>
                          <li>• Dubai Museum</li>
                          <li>• Heritage Village</li>
                          <li>• Al Shindagha Museum</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium mb-1">Traditional Markets:</p>
                        <ul className="space-y-1">
                          <li>• Gold Souk</li>
                          <li>• Spice Souk</li>
                          <li>• Textile Souk</li>
                          <li>• Perfume Souk</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Additional Information */}
            <section className="mt-12 space-y-6">
              <h3 className="text-2xl font-display font-bold">Essential Driving Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      Parking & Traffic Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <p>• Download Dubai RTA app for real-time traffic updates</p>
                    <p>• Paid parking zones operate 8 AM - 10 PM, Saturday to Thursday</p>
                    <p>• Free parking available at most malls with purchase validation</p>
                    <p>• Use Salik (toll) tags for highway convenience</p>
                    <p>• Follow speed limits: 80-120 km/h on highways, 40-60 km/h in city</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      Best Photography Times
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <p>• Golden Hour: 6:30-7:30 AM and 5:30-6:30 PM</p>
                    <p>• Blue Hour: 30 minutes after sunset for skyline shots</p>
                    <p>• Night Photography: 8 PM onwards for illuminated buildings</p>
                    <p>• Avoid midday sun (11 AM - 3 PM) for harsh shadows</p>
                    <p>• Cloudy days offer excellent even lighting</p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Navigation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="#coastal" className="block text-sm hover:text-primary transition-colors">
                    Coastal Routes
                  </Link>
                  <Link href="#downtown" className="block text-sm hover:text-primary transition-colors">
                    Downtown Circuit  
                  </Link>
                  <Link href="#desert" className="block text-sm hover:text-primary transition-colors">
                    Desert Highways
                  </Link>
                  <Link href="#shopping" className="block text-sm hover:text-primary transition-colors">
                    Shopping Routes
                  </Link>
                  <Link href="#cultural" className="block text-sm hover:text-primary transition-colors">
                    Cultural Drives
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Pages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/traffic-rules" className="block">
                    <Button variant="outline" className="w-full justify-start text-sm">
                      Traffic Rules & Regulations
                    </Button>
                  </Link>
                  <Link href="/about-roads" className="block">
                    <Button variant="outline" className="w-full justify-start text-sm">
                      About Dubai Roads
                    </Button>
                  </Link>
                  <Link href="/contact" className="block">
                    <Button variant="outline" className="w-full justify-start text-sm">
                      Contact & Support
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">External Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a 
                    href="https://www.visitdubai.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="outline" className="w-full justify-start text-sm">
                      Dubai Tourism Official
                    </Button>
                  </a>
                  <a 
                    href="https://www.rta.ae" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="outline" className="w-full justify-start text-sm">
                      RTA Dubai Transport
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="bg-accent/20">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 text-sm">Planning Your Trip?</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Get the most out of your Dubai road trip with our comprehensive guides and local insights.
                  </p>
                  <Button size="sm" className="w-full">
                    Download Route Maps
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}