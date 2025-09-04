import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContentPage from "@/components/ContentPage";

export const metadata = {
  title: "About Dubai Roads - Infrastructure and Development History",
  description: "Learn about Dubai's extensive road network, infrastructure development history, and the engineering excellence behind the emirate's world-class transportation system.",
  keywords: [
    "Dubai roads history",
    "UAE road infrastructure", 
    "Dubai road development",
    "Sheikh Zayed Road",
    "Dubai highway system",
    "RTA projects",
    "Dubai transportation network",
    "UAE road engineering"
  ],
};

export default function AboutRoadsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-screen">
        <ContentPage
          title="About Dubai Roads"
          subtitle="Infrastructure Excellence & Development History"
          heroImage={{
            src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-aerial-view-of-dubai%27s-mo-f934a254-20250904123111.jpg",
            alt: "Panoramic aerial view of Dubai's extensive road network showcasing modern infrastructure and urban planning"
          }}
        >
          {/* Main Content */}
          <div className="prose prose-lg max-w-none">
            <h2>Dubai's Road Infrastructure Overview</h2>
            <p>
              Dubai's road network stands as a testament to visionary urban planning and engineering excellence. 
              Spanning over 4,500 kilometers of modern highways, arterial roads, and local streets, the emirate's 
              transportation infrastructure supports millions of residents and visitors daily while maintaining 
              world-class safety and efficiency standards.
            </p>
            
            <h2>Historical Development</h2>
            <p>
              The transformation of Dubai's road network began in the 1960s with the construction of the first 
              major highway connecting Dubai to other emirates. The iconic Sheikh Zayed Road, completed in phases 
              throughout the 1970s and 1980s, became the backbone of Dubai's transportation system and a symbol 
              of the emirate's rapid modernization.
            </p>
            
            <h2>Key Infrastructure Projects</h2>
            <p>
              Major milestones in Dubai's road development include the Dubai-Al Ain Road, Emirates Road, 
              and the comprehensive Dubai Metro integration. Each project incorporated cutting-edge engineering 
              solutions and sustainable design principles to create a cohesive, efficient transportation network.
            </p>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-8">
            {/* Quick Facts */}
            <div className="bg-accent/50 rounded-xl p-6">
              <h3 className="text-xl font-display font-700 text-foreground mb-4">Quick Facts</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Total Road Length:</span>
                  <span className="font-medium">4,500+ km</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Major Highways:</span>
                  <span className="font-medium">12</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Traffic Signals:</span>
                  <span className="font-medium">1,200+</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Bridges:</span>
                  <span className="font-medium">180+</span>
                </li>
              </ul>
            </div>

            {/* Featured Image */}
            <div>
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/dubai%27s-advanced-multi-lane-highway-in-df0093bf-20250904123123.jpg"
                alt="Modern Dubai highway infrastructure with multiple lanes and smart traffic management systems"
                className="w-full rounded-xl object-cover aspect-[4/3]"
              />
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Advanced multi-lane highways with intelligent traffic systems
              </p>
            </div>

            {/* Engineering Excellence */}
            <div>
              <h3 className="text-lg font-display font-600 text-foreground mb-4">Engineering Excellence</h3>
              <div className="space-y-4">
                <div>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/high-quality-road-surface-construction-i-cee7771d-20250904123137.jpg"
                    alt="High-quality road construction showcasing Dubai's superior engineering standards"
                    className="w-full rounded-lg object-cover aspect-[16/10]"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    Premium construction materials and techniques ensure long-lasting road surfaces
                  </p>
                </div>
              </div>
            </div>

            {/* Latest Developments */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-display font-600 text-foreground mb-4">Latest Developments</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <div className="font-medium text-foreground">Smart Traffic Systems</div>
                  <div className="text-muted-foreground">AI-powered traffic management deployment</div>
                </li>
                <li>
                  <div className="font-medium text-foreground">Sustainable Materials</div>
                  <div className="text-muted-foreground">Eco-friendly road construction initiatives</div>
                </li>
                <li>
                  <div className="font-medium text-foreground">Safety Enhancements</div>
                  <div className="text-muted-foreground">Advanced barrier and lighting systems</div>
                </li>
              </ul>
            </div>

            {/* Related Links */}
            <div>
              <h3 className="text-lg font-display font-600 text-foreground mb-4">Related Information</h3>
              <div className="space-y-2">
                <a href="/quality-standards" className="block text-sm text-primary hover:underline">
                  Quality Standards & Construction Materials
                </a>
                <a href="/future-projects" className="block text-sm text-primary hover:underline">
                  Upcoming Infrastructure Projects
                </a>
                <a href="/traffic-rules" className="block text-sm text-primary hover:underline">
                  Traffic Rules & Safety Guidelines
                </a>
              </div>
            </div>
          </div>
        </ContentPage>
      </main>
      <SiteFooter />
    </>
  );
}