import Link from 'next/link';
import { ExternalLink, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-700 text-foreground">
                Dubai Roads Review
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your comprehensive source for Dubai road infrastructure information, traffic updates, 
                and transportation insights. Helping drivers navigate Dubai's world-class road network safely and efficiently.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/DubaiRoadsReview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com/DubaiRoadsReview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Follow us on Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/dubairoadreview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/dubai-roads-review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Connect with us on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-700 text-foreground">
                Infrastructure
              </h3>
              <nav className="space-y-2">
                <Link
                  href="/about-roads"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Dubai Roads
                </Link>
                <Link
                  href="/quality-standards"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Quality & Standards
                </Link>
                <Link
                  href="/future-projects"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Future Projects
                </Link>
                <Link
                  href="/traffic-rules"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Traffic Rules
                </Link>
              </nav>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-700 text-foreground">
                Resources
              </h3>
              <nav className="space-y-2">
                <Link
                  href="/tourist-routes"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Tourist Routes
                </Link>
                <Link
                  href="/news"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  News & Updates
                </Link>
                <Link
                  href="/contact"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
                <a
                  href="https://www.rta.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  RTA Official Site
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </nav>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-700 text-foreground">
                Contact Information
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong>Email:</strong><br />
                  <a
                    href="mailto:info@dubairoadreview.com"
                    className="text-primary hover:underline"
                  >
                    info@dubairoadreview.com
                  </a>
                </p>
                <p>
                  <strong>Phone:</strong><br />
                  <a
                    href="tel:+97143551234"
                    className="text-primary hover:underline"
                  >
                    +971 4 355-1234
                  </a>
                </p>
                <p>
                  <strong>Address:</strong><br />
                  Office 123, Business Tower<br />
                  Sheikh Zayed Road<br />
                  Dubai, United Arab Emirates
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Dubai Roads Review. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
              <Link
                href="/privacy-policy"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
              <a
                href="https://u.ae"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                UAE Government
                <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}