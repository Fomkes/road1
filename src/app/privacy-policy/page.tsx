import { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Dubai Roads Review',
  description: 'Privacy Policy for Dubai Roads Review. Learn how we collect, use, and protect your personal information when you use our website and services.',
  keywords: 'privacy policy, data protection, GDPR compliance, Dubai Roads Review, user privacy, cookies policy',
  authors: [{ name: 'Dubai Roads Review' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Privacy Policy | Dubai Roads Review',
    description: 'Privacy Policy for Dubai Roads Review. Learn how we collect, use, and protect your personal information.',
    url: 'https://dubairoadreview.com/privacy-policy',
    siteName: 'Dubai Roads Review',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Dubai Roads Review',
    description: 'Privacy Policy for Dubai Roads Review. Learn how we collect, use, and protect your personal information.',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl pt-24">
          {/* Breadcrumb Navigation */}
          <nav className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">Privacy Policy</span>
            </div>
          </nav>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <div className="text-muted-foreground text-sm space-y-1">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-gray max-w-none">
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <p className="text-foreground leading-relaxed mb-0">
                At Dubai Roads Review, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>dubairoadreview.com</strong> and use our services.
              </p>
            </div>

            {/* Table of Contents */}
            <div className="bg-secondary/50 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-display font-semibold text-foreground mb-4">Table of Contents</h2>
              <ol className="space-y-2 text-sm">
                <li><a href="#information-collection" className="text-foreground hover:text-primary">1. Information We Collect</a></li>
                <li><a href="#information-use" className="text-foreground hover:text-primary">2. How We Use Your Information</a></li>
                <li><a href="#information-sharing" className="text-foreground hover:text-primary">3. Information Sharing and Disclosure</a></li>
                <li><a href="#cookies-tracking" className="text-foreground hover:text-primary">4. Cookies and Tracking Technologies</a></li>
                <li><a href="#data-security" className="text-foreground hover:text-primary">5. Data Security</a></li>
                <li><a href="#data-retention" className="text-foreground hover:text-primary">6. Data Retention</a></li>
                <li><a href="#user-rights" className="text-foreground hover:text-primary">7. Your Rights and Choices</a></li>
                <li><a href="#gdpr-compliance" className="text-foreground hover:text-primary">8. GDPR Compliance</a></li>
                <li><a href="#analytics-advertising" className="text-foreground hover:text-primary">9. Analytics and Advertising</a></li>
                <li><a href="#third-party-links" className="text-foreground hover:text-primary">10. Third-Party Links</a></li>
                <li><a href="#children-privacy" className="text-foreground hover:text-primary">11. Children's Privacy</a></li>
                <li><a href="#policy-changes" className="text-foreground hover:text-primary">12. Changes to Privacy Policy</a></li>
                <li><a href="#contact-information" className="text-foreground hover:text-primary">13. Contact Information</a></li>
              </ol>
            </div>

            {/* Section 1 */}
            <section id="information-collection" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">1. Information We Collect</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">1.1 Personal Information</h3>
              <p className="text-foreground mb-4">We may collect personal information that you voluntarily provide to us, including:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Name and contact information (email address, phone number)</li>
                <li>Demographic information (age, location, preferences)</li>
                <li>User-generated content (comments, reviews, feedback)</li>
                <li>Communication preferences</li>
                <li>Professional information (if applicable)</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">1.2 Automatically Collected Information</h3>
              <p className="text-foreground mb-4">When you visit our website, we automatically collect certain information:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>IP address and geographic location</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Device information (type, screen resolution)</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website</li>
                <li>Date and time of visits</li>
                <li>Search terms used to find our site</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">1.3 Cookies and Similar Technologies</h3>
              <p className="text-foreground mb-4">We use cookies, web beacons, and similar technologies to enhance your browsing experience and collect usage information. For detailed information, please see Section 4 below.</p>
            </section>

            {/* Section 2 */}
            <section id="information-use" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <p className="text-foreground mb-4">We use the collected information for the following purposes:</p>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">2.1 Service Provision</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Provide and maintain our website and services</li>
                <li>Process and respond to your inquiries and requests</li>
                <li>Deliver content and information relevant to your interests</li>
                <li>Enable user interaction features (comments, reviews)</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">2.2 Communication</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Send administrative information and updates</li>
                <li>Respond to customer service requests</li>
                <li>Send newsletters and promotional materials (with consent)</li>
                <li>Notify you about changes to our services or policies</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">2.3 Analytics and Improvement</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Analyze website usage and user behavior</li>
                <li>Improve our website, products, and services</li>
                <li>Conduct research and analytics</li>
                <li>Monitor and analyze trends and usage patterns</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">2.4 Legal and Security</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Comply with legal obligations</li>
                <li>Protect against fraud and security threats</li>
                <li>Enforce our terms and conditions</li>
                <li>Resolve disputes and troubleshoot problems</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="information-sharing" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">3. Information Sharing and Disclosure</h2>
              <p className="text-foreground mb-4">We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">3.1 Service Providers</h3>
              <p className="text-foreground mb-4">We may share information with trusted third-party service providers who assist us in:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Website hosting and maintenance</li>
                <li>Email marketing and communication</li>
                <li>Analytics and data analysis</li>
                <li>Payment processing (if applicable)</li>
                <li>Customer support services</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">3.2 Legal Requirements</h3>
              <p className="text-foreground mb-4">We may disclose your information when required by law or in response to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Legal processes, subpoenas, or court orders</li>
                <li>Government agency requests</li>
                <li>Protection of our rights, property, or safety</li>
                <li>Protection of users or the public</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">3.3 Business Transfers</h3>
              <p className="text-foreground mb-4">In the event of a merger, acquisition, or sale of business assets, your information may be transferred as part of the transaction, subject to appropriate confidentiality measures.</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">3.4 Consent</h3>
              <p className="text-foreground mb-4">We may share information with your explicit consent or at your direction.</p>
            </section>

            {/* Section 4 */}
            <section id="cookies-tracking" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">4. Cookies and Tracking Technologies</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">4.1 What Are Cookies</h3>
              <p className="text-foreground mb-4">Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience and understand how our site is used.</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">4.2 Types of Cookies We Use</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-foreground">
                <li><strong>Essential Cookies:</strong> Necessary for website functionality and cannot be disabled</li>
                <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Functional Cookies:</strong> Remember your preferences and improve user experience</li>
                <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements and track campaign effectiveness</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">4.3 Managing Cookies</h3>
              <p className="text-foreground mb-4">You can control cookies through your browser settings. However, disabling certain cookies may affect website functionality. Most browsers allow you to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>View and delete cookies</li>
                <li>Block cookies from specific sites</li>
                <li>Block all cookies</li>
                <li>Receive notifications when cookies are set</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">4.4 Third-Party Tracking</h3>
              <p className="text-foreground mb-4">We may use third-party services like Google Analytics, Google Ads, and social media plugins that may set their own cookies and track user behavior across websites.</p>
            </section>

            {/* Section 5 */}
            <section id="data-security" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">5. Data Security</h2>
              <p className="text-foreground mb-4">We implement appropriate technical and organizational security measures to protect your personal information:</p>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">5.1 Technical Safeguards</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure server infrastructure</li>
                <li>Regular security updates and patches</li>
                <li>Firewall protection</li>
                <li>Access controls and authentication</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">5.2 Administrative Safeguards</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Limited access to personal information</li>
                <li>Employee training on data protection</li>
                <li>Regular security assessments</li>
                <li>Incident response procedures</li>
              </ul>

              <p className="text-foreground mb-4">While we strive to protect your information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security but continuously work to improve our security measures.</p>
            </section>

            {/* Section 6 */}
            <section id="data-retention" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">6. Data Retention</h2>
              <p className="text-foreground mb-4">We retain your personal information only as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</p>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">6.1 Retention Periods</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li><strong>Contact Information:</strong> Until you request deletion or unsubscribe</li>
                <li><strong>Usage Data:</strong> Typically retained for 2-3 years for analytics purposes</li>
                <li><strong>Cookies:</strong> According to their individual expiration dates</li>
                <li><strong>Legal Records:</strong> As required by applicable laws and regulations</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">6.2 Deletion</h3>
              <p className="text-foreground mb-4">When information is no longer needed, we securely delete or anonymize it in accordance with our data retention policies and applicable legal requirements.</p>
            </section>

            {/* Section 7 */}
            <section id="user-rights" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">7. Your Rights and Choices</h2>
              <p className="text-foreground mb-4">You have several rights regarding your personal information:</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">7.1 Access and Portability</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Request access to your personal information</li>
                <li>Receive a copy of your data in a portable format</li>
                <li>Request information about how your data is processed</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">7.2 Correction and Update</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Correct inaccurate personal information</li>
                <li>Update incomplete information</li>
                <li>Modify your communication preferences</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">7.3 Deletion and Restriction</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Request deletion of your personal information</li>
                <li>Restrict processing in certain circumstances</li>
                <li>Object to processing based on legitimate interests</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">7.4 Marketing Communications</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Unsubscribe from marketing emails</li>
                <li>Opt out of promotional communications</li>
                <li>Update your communication preferences</li>
              </ul>

              <p className="text-foreground mb-4">To exercise these rights, please contact us using the information provided in Section 13.</p>
            </section>

            {/* Section 8 */}
            <section id="gdpr-compliance" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">8. GDPR Compliance</h2>
              <p className="text-foreground mb-4">For users in the European Union, we comply with the General Data Protection Regulation (GDPR):</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">8.1 Legal Basis for Processing</h3>
              <p className="text-foreground mb-4">We process your personal data based on:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li><strong>Consent:</strong> When you provide explicit consent</li>
                <li><strong>Legitimate Interest:</strong> For website analytics and improvement</li>
                <li><strong>Legal Obligation:</strong> To comply with applicable laws</li>
                <li><strong>Vital Interest:</strong> To protect health and safety</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">8.2 Data Subject Rights</h3>
              <p className="text-foreground mb-4">Under GDPR, you have additional rights including:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Right to withdraw consent at any time</li>
                <li>Right to object to automated decision-making</li>
                <li>Right to lodge a complaint with supervisory authorities</li>
                <li>Right to receive information in a concise and transparent manner</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">8.3 Data Transfers</h3>
              <p className="text-foreground mb-4">If we transfer your data outside the EU, we ensure appropriate safeguards are in place, such as adequacy decisions or standard contractual clauses.</p>
            </section>

            {/* Section 9 */}
            <section id="analytics-advertising" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">9. Analytics and Advertising</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">9.1 Google Analytics</h3>
              <p className="text-foreground mb-4">We use Google Analytics to analyze website usage. Google Analytics uses cookies to collect information about how visitors use our site. You can opt out by installing the Google Analytics opt-out browser add-on.</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">9.2 Google Ads</h3>
              <p className="text-foreground mb-4">We may use Google Ads for advertising purposes. Google may use cookies to show ads based on your visits to our site and other sites on the internet. You can opt out of personalized advertising by visiting Google's Ads Settings.</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">9.3 Social Media Integration</h3>
              <p className="text-foreground mb-4">Our website may include social media features and widgets. These features may collect information about your IP address and pages visited, and may set cookies to enable proper functionality.</p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">9.4 Advertising Partners</h3>
              <p className="text-foreground mb-4">We may work with advertising partners who use cookies and similar technologies to provide targeted advertising. These partners may collect information about your browsing activities across different websites.</p>
            </section>

            {/* Section 10 */}
            <section id="third-party-links" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">10. Third-Party Links</h2>
              <p className="text-foreground mb-4">Our website may contain links to third-party websites, including:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>Government websites (RTA Dubai, UAE Government Portal)</li>
                <li>News sources (Gulf News, Khaleej Times)</li>
                <li>Social media platforms</li>
                <li>Partner organizations</li>
              </ul>
              <p className="text-foreground mb-4">We are not responsible for the privacy practices of these third-party sites. We encourage you to read their privacy policies before providing any personal information.</p>
            </section>

            {/* Section 11 */}
            <section id="children-privacy" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">11. Children's Privacy</h2>
              <p className="text-foreground mb-4">Our services are not directed to children under 16 years of age. We do not knowingly collect personal information from children under 16. If we become aware that we have collected personal information from a child under 16, we will take steps to delete such information promptly.</p>
              <p className="text-foreground mb-4">If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately using the information provided in Section 13.</p>
            </section>

            {/* Section 12 */}
            <section id="policy-changes" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">12. Changes to Privacy Policy</h2>
              <p className="text-foreground mb-4">We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make changes:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
                <li>We will update the "Last Updated" date at the top of this policy</li>
                <li>Significant changes will be highlighted on our website</li>
                <li>We may notify users via email for material changes</li>
                <li>Continued use of our services constitutes acceptance of the updated policy</li>
              </ul>
              <p className="text-foreground mb-4">We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.</p>
            </section>

            {/* Section 13 - Contact Information */}
            <section id="contact-information" className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">13. Contact Information</h2>
              <p className="text-foreground mb-4">If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
              
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-display font-semibold text-foreground mb-4">Dubai Roads Review</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:info@dubairoadreview.com" className="text-primary hover:underline">
                        info@dubairoadreview.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Office Address</p>
                      <p className="text-foreground">
                        Business Bay<br />
                        Dubai, United Arab Emirates
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <a href="tel:+971-4-XXX-XXXX" className="text-primary hover:underline">
                        +971-4-XXX-XXXX
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Response Time:</strong> We will respond to your inquiries within 30 days in accordance with applicable data protection laws. For urgent matters, please specify in your communication.
                </p>
              </div>
            </section>

            {/* Footer Note */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                This Privacy Policy is effective as of January 1, 2024, and applies to all users of Dubai Roads Review website and services.
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}