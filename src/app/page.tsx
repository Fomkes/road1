import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Home from "@/components/Home";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-screen">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="py-8 lg:py-12">
            <Home />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}