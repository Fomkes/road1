import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, Mail, Phone, MapPin, Calendar, FileText } from "lucide-react"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Terms of Service - Dubai Roads Review | Legal Information & User Agreement",
  description: "Complete Terms of Service for Dubai Roads Review. Understand your rights and responsibilities when using our Dubai road infrastructure information platform.",
  keywords: [
    "terms of service",
    "user agreement", 
    "legal terms",
    "Dubai Roads Review",
    "UAE road information",
    "website terms",
    "user responsibilities",
    "legal disclaimers",
    "Dubai infrastructure",
    "RTA compliance"
  ],
  authors: [{ name: "Dubai Roads Review Team" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Terms of Service - Dubai Roads Review",
    description: "Complete Terms of Service for Dubai Roads Review platform covering user agreements, responsibilities, and legal compliance for UAE road infrastructure information.",
    url: "https://dubairoadreview.com/terms",
    siteName: "Dubai Roads Review",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://dubairoadreview.com/og-terms.jpg",
        width: 1200,
        height: 630,
        alt: "Dubai Roads Review Terms of Service"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service - Dubai Roads Review",
    description: "Comprehensive terms of service and user agreement for Dubai Roads Review platform",
    images: ["https://dubairoadreview.com/og-terms.jpg"],
    creator: "@DubaiRoadsReview"
  },
  alternates: {
    canonical: "https://dubairoadreview.com/terms"
  }
}

const tableOfContents = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "services", title: "Description of Services" },
  { id: "responsibilities", title: "User Responsibilities and Conduct" },
  { id: "intellectual-property", title: "Intellectual Property Rights" },
  { id: "user-content", title: "User-Generated Content Policy" },
  { id: "privacy", title: "Privacy and Data Protection" },
  { id: "disclaimers", title: "Disclaimers and Limitations" },
  { id: "availability", title: "Website Availability" },
  { id: "external-links", title: "External Links and Third-Party Content" },
  { id: "prohibited-uses", title: "Prohibited Uses" },
  { id: "termination", title: "Termination of Access" },
  { id: "governing-law", title: "Governing Law and Jurisdiction" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact Information" }
]

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-1 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">Terms of Service</span>
        </nav>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Terms of Service
            </h1>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Effective Date: January 1, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span>Last Updated: January 1, 2024</span>
              </div>
            </div>
          </div>

          {/* Table of Contents */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <h2 className="font-display text-xl font-bold mb-4">Table of Contents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {tableOfContents.map((item, index) => (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted transition-colors group"
                  >
                    <span className="text-muted-foreground text-sm font-medium min-w-[1.5rem]">
                      {index + 1}.
                    </span>
                    <span className="text-sm group-hover:text-foreground transition-colors">
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Terms Content */}
          <div className="prose prose-lg max-w-none">
            
            {/* Acceptance of Terms */}
            <section id="acceptance" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <div className="space-y-4">
                <p>
                  By accessing and using the Dubai Roads Review website ("Website"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <p>
                  These Terms of Service ("Terms") constitute a legally binding agreement between you and Dubai Roads Review ("we," "us," or "our") regarding your use of our website and services. Your continued use of the Website constitutes acceptance of any modifications to these Terms.
                </p>
              </div>
            </section>

            {/* Description of Services */}
            <section id="services" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">2. Description of Services</h2>
              <div className="space-y-4">
                <p>
                  Dubai Roads Review is an informational platform that provides comprehensive information about Dubai and UAE road infrastructure, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Road quality assessments and reviews</li>
                  <li>Traffic conditions and updates</li>
                  <li>Infrastructure development news</li>
                  <li>Transportation guidelines and regulations</li>
                  <li>Safety recommendations and tips</li>
                  <li>Links to official government and RTA resources</li>
                </ul>
                <Card className="bg-accent/50 border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-medium text-sm">
                      <strong>Important Notice:</strong> Dubai Roads Review is an independent informational platform. 
                      We are not affiliated with the Roads and Transport Authority (RTA), Dubai Municipality, 
                      or any government entity. All information provided should be verified with official sources.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* User Responsibilities */}
            <section id="responsibilities" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">3. User Responsibilities and Conduct</h2>
              <div className="space-y-4">
                <p>As a user of Dubai Roads Review, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the Website only for lawful purposes and in accordance with these Terms</li>
                  <li>Verify all road and traffic information with official RTA and government sources</li>
                  <li>Not rely solely on our content for critical transportation decisions</li>
                  <li>Respect intellectual property rights of all content providers</li>
                  <li>Provide accurate information when submitting content or feedback</li>
                  <li>Comply with all applicable UAE laws and regulations</li>
                  <li>Not attempt to gain unauthorized access to our systems or services</li>
                </ul>
                <p>
                  You acknowledge that road conditions, traffic rules, and infrastructure can change rapidly, 
                  and you are responsible for staying informed through official channels including the RTA website, 
                  Dubai Police, and other government authorities.
                </p>
              </div>
            </section>

            {/* Intellectual Property */}
            <section id="intellectual-property" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">4. Intellectual Property Rights</h2>
              <div className="space-y-4">
                <p>
                  All content on Dubai Roads Review, including but not limited to text, graphics, logos, 
                  images, audio clips, digital downloads, and software, is the property of Dubai Roads Review 
                  or its content suppliers and is protected by UAE and international copyright laws.
                </p>
                <h3 className="font-display text-lg font-semibold">Our Content</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Original articles, reviews, and analyses</li>
                  <li>Website design and user interface</li>
                  <li>Compiled data and information presentations</li>
                  <li>Photography and visual content (unless otherwise credited)</li>
                </ul>
                <h3 className="font-display text-lg font-semibold">Third-Party Content</h3>
                <p>
                  We respect the intellectual property rights of others and expect our users to do the same. 
                  Content from official sources such as RTA, Dubai Municipality, and government portals 
                  remains the property of their respective owners and is used under fair use provisions.
                </p>
              </div>
            </section>

            {/* User-Generated Content */}
            <section id="user-content" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">5. User-Generated Content Policy</h2>
              <div className="space-y-4">
                <p>
                  Dubai Roads Review may allow users to submit comments, feedback, reviews, and other content. 
                  By submitting content, you grant us a non-exclusive, worldwide, royalty-free license to use, 
                  modify, and distribute your content in connection with our services.
                </p>
                <h3 className="font-display text-lg font-semibold">Content Guidelines</h3>
                <p>User-generated content must not contain:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>False or misleading information about road conditions or traffic rules</li>
                  <li>Content that violates UAE laws or regulations</li>
                  <li>Harassment, threats, or inappropriate language</li>
                  <li>Spam, promotional content, or commercial solicitation</li>
                  <li>Personal information of third parties without consent</li>
                  <li>Copyright-infringing material</li>
                </ul>
                <p>
                  We reserve the right to remove any user-generated content that violates these guidelines 
                  or is deemed inappropriate for our platform.
                </p>
              </div>
            </section>

            {/* Privacy and Data Protection */}
            <section id="privacy" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">6. Privacy and Data Protection</h2>
              <div className="space-y-4">
                <p>
                  Your privacy is important to us. Our collection and use of personal information is governed 
                  by our Privacy Policy, which is incorporated into these Terms by reference.
                </p>
                <h3 className="font-display text-lg font-semibold">Data We Collect</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Website usage analytics and performance data</li>
                  <li>Contact information when voluntarily provided</li>
                  <li>Cookies and tracking technologies for website optimization</li>
                  <li>User-submitted content and feedback</li>
                </ul>
                <p>
                  We comply with applicable UAE data protection regulations and implement appropriate 
                  security measures to protect your personal information. For detailed information, 
                  please review our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            </section>

            {/* Disclaimers */}
            <section id="disclaimers" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">7. Disclaimers and Limitations of Liability</h2>
              <Card className="bg-destructive/10 border-l-4 border-l-destructive mb-6">
                <CardContent className="p-4">
                  <p className="font-medium text-sm">
                    <strong>IMPORTANT LEGAL DISCLAIMER:</strong> The information on Dubai Roads Review 
                    is provided for general informational purposes only and should not be considered 
                    as official traffic guidance or road safety advice.
                  </p>
                </CardContent>
              </Card>
              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold">Information Accuracy</h3>
                <p>
                  While we strive to provide accurate and up-to-date information, we make no representations 
                  or warranties about the completeness, accuracy, or reliability of any information on the Website. 
                  Road conditions, traffic rules, and infrastructure details can change without notice.
                </p>
                <h3 className="font-display text-lg font-semibold">Official Sources</h3>
                <p>
                  For official and legally binding information, always consult:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Roads and Transport Authority (RTA) - <span className="text-primary">rta.ae</span></li>
                  <li>Dubai Police - <span className="text-primary">dubaipolice.gov.ae</span></li>
                  <li>UAE Government Portal - <span className="text-primary">u.ae</span></li>
                  <li>Dubai Municipality - <span className="text-primary">dm.gov.ae</span></li>
                </ul>
                <h3 className="font-display text-lg font-semibold">Limitation of Liability</h3>
                <p>
                  Dubai Roads Review shall not be liable for any direct, indirect, incidental, special, 
                  or consequential damages resulting from the use or inability to use our Website or services, 
                  including but not limited to traffic violations, accidents, or navigation errors.
                </p>
              </div>
            </section>

            {/* Website Availability */}
            <section id="availability" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">8. Website Availability and Maintenance</h2>
              <div className="space-y-4">
                <p>
                  We strive to maintain continuous availability of our Website, but we do not guarantee 
                  uninterrupted access. The Website may be temporarily unavailable due to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Scheduled maintenance and updates</li>
                  <li>Technical difficulties or server issues</li>
                  <li>Force majeure events beyond our control</li>
                  <li>Security-related interventions</li>
                </ul>
                <p>
                  We reserve the right to modify, suspend, or discontinue any aspect of the Website 
                  at any time without prior notice.
                </p>
              </div>
            </section>

            {/* External Links */}
            <section id="external-links" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">9. External Links and Third-Party Content</h2>
              <div className="space-y-4">
                <p>
                  Dubai Roads Review contains links to external websites and references third-party content 
                  for informational purposes. These external sites include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Official UAE government portals and RTA websites</li>
                  <li>News sources such as Gulf News and other reputable outlets</li>
                  <li>Municipal and regulatory authority websites</li>
                  <li>Transportation and infrastructure organizations</li>
                </ul>
                <p>
                  We do not control external websites and are not responsible for their content, accuracy, 
                  or availability. The inclusion of links does not imply endorsement of the linked sites 
                  or their operators. Users access external links at their own risk.
                </p>
              </div>
            </section>

            {/* Prohibited Uses */}
            <section id="prohibited-uses" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">10. Prohibited Uses</h2>
              <div className="space-y-4">
                <p>You may not use Dubai Roads Review for any of the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Distributing false or misleading traffic or road information</li>
                  <li>Attempting to circumvent traffic rules or regulations</li>
                  <li>Harvesting personal information of other users</li>
                  <li>Automated data collection or scraping without permission</li>
                  <li>Uploading malicious software or conducting cyber attacks</li>
                  <li>Violating UAE internet and media regulations</li>
                  <li>Commercial use without proper authorization</li>
                  <li>Impersonating government officials or agencies</li>
                </ul>
                <p>
                  Violation of these prohibited uses may result in immediate termination of access 
                  and potential legal action under UAE law.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section id="termination" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">11. Termination of Access</h2>
              <div className="space-y-4">
                <p>
                  We reserve the right to terminate or suspend access to our Website immediately, 
                  without prior notice or liability, for any reason, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Breach of these Terms of Service</li>
                  <li>Violation of UAE laws or regulations</li>
                  <li>Misuse of our platform or services</li>
                  <li>Suspicious or fraudulent activity</li>
                </ul>
                <p>
                  Upon termination, your right to use the Website will cease immediately. 
                  Provisions that should survive termination will remain in effect, including 
                  intellectual property rights, disclaimers, and governing law clauses.
                </p>
              </div>
            </section>

            {/* Governing Law */}
            <section id="governing-law" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">12. Governing Law and Jurisdiction</h2>
              <div className="space-y-4">
                <p>
                  These Terms of Service are governed by and construed in accordance with the laws 
                  of the United Arab Emirates and the Emirate of Dubai. Any disputes arising from 
                  these Terms or your use of the Website shall be subject to the exclusive jurisdiction 
                  of the courts of Dubai, UAE.
                </p>
                <h3 className="font-display text-lg font-semibold">Compliance Requirements</h3>
                <p>Our operations comply with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>UAE Federal Law on Combating Information Technology Crimes</li>
                  <li>Dubai Media and Internet City regulations</li>
                  <li>UAE Data Protection Law</li>
                  <li>Telecommunications Regulatory Authority (TRA) guidelines</li>
                </ul>
              </div>
            </section>

            {/* Changes to Terms */}
            <section id="changes" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">13. Changes to Terms</h2>
              <div className="space-y-4">
                <p>
                  We reserve the right to update or modify these Terms of Service at any time 
                  without prior notice. Changes will be effective immediately upon posting on this page. 
                  We encourage you to review these Terms periodically.
                </p>
                <p>
                  Significant changes will be highlighted with updated effective dates at the top 
                  of this page. Your continued use of the Website after any changes constitutes 
                  acceptance of the new Terms.
                </p>
                <Card className="bg-accent/50">
                  <CardContent className="p-4">
                    <p className="text-sm">
                      <strong>Notification:</strong> Major changes to these Terms will be announced 
                      on our main website and may be communicated through other channels when appropriate.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Contact Information */}
            <section id="contact" className="mb-12">
              <h2 className="font-display text-2xl font-bold mb-4">14. Contact Information</h2>
              <div className="space-y-6">
                <p>
                  If you have any questions, concerns, or feedback regarding these Terms of Service 
                  or our Website, please contact us using the information below:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-display text-lg font-semibold mb-4">General Inquiries</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">legal@dubairoadreview.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">+971 4 XXX XXXX</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-display text-lg font-semibold mb-4">Business Address</h3>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                        <div className="text-sm">
                          <p>Dubai Roads Review</p>
                          <p>Business Bay, Dubai</p>
                          <p>United Arab Emirates</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-muted/50">
                  <CardContent className="p-6">
                    <h3 className="font-display text-lg font-semibold mb-3">Response Time</h3>
                    <p className="text-sm text-muted-foreground">
                      We aim to respond to all legal and terms-related inquiries within 3-5 business days. 
                      For urgent matters, please clearly mark your communication as "URGENT" in the subject line.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}