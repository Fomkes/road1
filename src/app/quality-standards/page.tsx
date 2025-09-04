import { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ContentPage from '@/components/ContentPage';
import { Building, Lightbulb, MapPin, Settings, Shield, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Quality & Standards | Dubai Roads Review',
  description: 'Comprehensive overview of Dubai\'s road quality standards, construction materials, maintenance protocols, and safety measures that maintain world-class infrastructure.',
  keywords: 'Dubai road quality, construction standards, road materials, infrastructure maintenance, UAE road safety, RTA standards',
};

export default function QualityStandardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <ContentPage
          title="Quality & Standards"
          subtitle="World-Class Construction Materials and Maintenance Protocols"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Quality & Standards', href: '/quality-standards' }
          ]}
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Dubai's road infrastructure represents the pinnacle of modern engineering excellence, 
              utilizing cutting-edge materials and construction techniques to create a transportation 
              network that consistently ranks among the world's best.
            </p>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Construction Materials and Specifications
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center mb-4">
                  <Truck className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-display font-700 text-foreground">
                    Premium Asphalt Composition
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Dubai utilizes high-grade polymer-modified asphalt with enhanced durability ratings. 
                  The asphalt mixture includes locally sourced limestone aggregates and imported bitumen 
                  optimized for extreme heat conditions, ensuring road surfaces maintain integrity 
                  in temperatures exceeding 50°C.
                </p>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center mb-4">
                  <Building className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-display font-700 text-foreground">
                    Advanced Base Layers
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Multi-layered foundation systems incorporate crushed stone base courses, 
                  cement-stabilized sub-bases, and geotextile reinforcement materials. 
                  This engineering approach provides exceptional load-bearing capacity 
                  for heavy commercial traffic and long-term structural stability.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Road Marking and Signage Standards
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Dubai's road marking system adheres to internationally recognized standards while 
              incorporating region-specific enhancements for optimal visibility and safety in 
              desert conditions.
            </p>

            <div className="bg-accent/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-display font-700 text-foreground mb-4">
                Retroreflective Marking Technology
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Glass bead application for enhanced nighttime visibility with 200+ millicandela retroreflectivity
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Thermoplastic marking materials resistant to UV degradation and thermal expansion
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Color-coded lane designation system with standardized width specifications
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Reflective raised pavement markers (RPMs) at strategic intervals for lane guidance
                </li>
              </ul>
            </div>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Advanced Lighting Infrastructure
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-card rounded-lg border border-border p-4">
                <Lightbulb className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-display font-600 text-foreground text-lg mb-2">LED Technology</h4>
                <p className="text-sm text-muted-foreground">
                  Energy-efficient LED street lighting with smart dimming capabilities and 
                  maintenance-friendly modular designs.
                </p>
              </div>
              
              <div className="bg-card rounded-lg border border-border p-4">
                <Settings className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-display font-600 text-foreground text-lg mb-2">Smart Controls</h4>
                <p className="text-sm text-muted-foreground">
                  Automated lighting management systems that adjust intensity based on 
                  traffic density, weather conditions, and time of day.
                </p>
              </div>
              
              <div className="bg-card rounded-lg border border-border p-4">
                <Shield className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-display font-600 text-foreground text-lg mb-2">Safety Integration</h4>
                <p className="text-sm text-muted-foreground">
                  Coordinated lighting design with emergency services access points, 
                  pedestrian crossings, and intersection safety zones.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Service Areas and Facilities
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Dubai's highway network features strategically located service areas designed to 
              international standards, providing essential amenities for long-distance travelers 
              and commercial transport operators.
            </p>

            <div className="bg-card rounded-lg border border-border p-6 mb-8">
              <h3 className="text-xl font-display font-700 text-foreground mb-4">
                Comprehensive Service Facilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-600 text-foreground mb-3">Refueling Stations</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Multi-fuel dispensing systems (petrol, diesel, CNG)</li>
                    <li>• Electric vehicle charging infrastructure</li>
                    <li>• Commercial vehicle refueling bays</li>
                    <li>• 24/7 automated payment systems</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-display font-600 text-foreground mb-3">Traveler Amenities</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Climate-controlled rest areas</li>
                    <li>• Food and beverage facilities</li>
                    <li>• Prayer rooms and ablution facilities</li>
                    <li>• Emergency communication systems</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Quality Assurance and Testing Protocols
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The Roads and Transport Authority (RTA) implements rigorous quality control 
              measures throughout all phases of road construction and maintenance, ensuring 
              compliance with both local regulations and international standards.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-display font-700 text-foreground mb-4">
                  Construction Phase Testing
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <MapPin className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Material composition analysis and aggregate gradation testing
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Compaction density verification using nuclear gauge testing
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Surface smoothness measurement with profilometer equipment
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Thickness verification through core sampling procedures
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-display font-700 text-foreground mb-4">
                  Ongoing Maintenance Standards
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Scheduled pavement condition surveys every 6 months
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Preventive maintenance scheduling based on traffic load analysis
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Emergency response protocols for immediate hazard mitigation
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                    Performance monitoring through IoT sensors and data analytics
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-primary/5 rounded-lg p-6 border-l-4 border-primary">
              <h3 className="text-xl font-display font-700 text-foreground mb-3">
                International Certification Compliance
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Dubai's road construction standards align with ISO 9001 quality management systems, 
                ASTM International material specifications, and European EN standards for pavement 
                design. All contractors must demonstrate certified compliance with these international 
                benchmarks before project approval.
              </p>
            </div>

            <h2 className="text-3xl font-display font-800 text-foreground mt-12 mb-6">
              Environmental Considerations
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Sustainability principles guide Dubai's road construction practices, incorporating 
              environmentally conscious materials and construction techniques to minimize ecological 
              impact while maintaining superior performance standards.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-2xl font-display font-800 text-primary mb-2">35%</div>
                <div className="text-sm text-muted-foreground">Recycled Content in New Construction</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-2xl font-display font-800 text-primary mb-2">25 Years</div>
                <div className="text-sm text-muted-foreground">Average Pavement Lifespan</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-2xl font-display font-800 text-primary mb-2">99.2%</div>
                <div className="text-sm text-muted-foreground">Material Recovery Rate</div>
              </div>
            </div>
          </div>
        </ContentPage>
      </main>
      
      <SiteFooter />
    </div>
  );
}