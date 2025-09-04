import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { ExternalLink, Shield, AlertTriangle, Car, MapPin, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dubai Traffic Rules & Safety | Complete Guide for Drivers',
  description: 'Comprehensive guide to Dubai traffic rules, speed limits, parking regulations, and safety requirements. Official information for residents and tourists.',
  keywords: ['Dubai traffic rules', 'UAE driving laws', 'speed limits Dubai', 'RTA regulations', 'Dubai parking rules', 'traffic fines UAE']
}

export default function TrafficRulesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container max-w-7xl mx-auto px-4 py-8 mt-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span>Traffic Rules & Safety</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-display font-bold mb-4">
                  Dubai Traffic Rules & Safety: Complete Driver's Guide
                </h1>
                <p className="text-lg text-muted-foreground">
                  Navigate Dubai's roads safely and legally with our comprehensive guide to traffic regulations, 
                  speed limits, parking rules, and safety requirements. Stay informed with the latest RTA guidelines 
                  and avoid penalties while exploring the emirate.
                </p>
              </div>

              {/* Quick Alert */}
              <Card className="border-amber-200 bg-amber-50">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-800">
                        Important: Traffic rules are strictly enforced in Dubai using advanced camera systems. 
                        All fines must be paid before vehicle registration renewal.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Speed Limits & Regulations */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Speed Limits & Regulations</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Car className="h-5 w-5" />
                      <span>Highway Speed Limits</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Sheikh Zayed Road (E11)</span>
                      <Badge variant="outline">100 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Dubai-Al Ain Road (E66)</span>
                      <Badge variant="outline">120 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Emirates Road (E611)</span>
                      <Badge variant="outline">120 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Al Khail Road (E44)</span>
                      <Badge variant="outline">100 km/h</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>City & Residential Areas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>City Center Areas</span>
                      <Badge variant="outline">60 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Residential Areas</span>
                      <Badge variant="outline">40 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>School Zones</span>
                      <Badge variant="outline">30 km/h</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Industrial Areas</span>
                      <Badge variant="outline">80 km/h</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <h4 className="font-semibold mb-2">Speed Buffer Policy</h4>
                  <p className="text-sm text-muted-foreground">
                    Dubai follows a 20 km/h speed buffer policy. Cameras are triggered when vehicles exceed 
                    the speed limit by more than 20 km/h. However, this buffer should not be relied upon 
                    as speed limits may change and enforcement can vary.
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* Parking Rules */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Parking Rules</h2>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5" />
                      <span>Paid Parking Zones</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2">Commercial Areas</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Bur Dubai: AED 2/hour</li>
                          <li>• Deira: AED 2/hour</li>
                          <li>• Business Bay: AED 3/hour</li>
                          <li>• DIFC: AED 4/hour</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-2">Tourist Areas</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Dubai Marina: AED 3/hour</li>
                          <li>• JBR: AED 4/hour</li>
                          <li>• Downtown Dubai: AED 4/hour</li>
                          <li>• Dubai Mall area: AED 5/hour</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-700 mb-2">Residential</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Jumeirah: AED 2/hour</li>
                          <li>• Satwa: AED 1/hour</li>
                          <li>• Karama: AED 1/hour</li>
                          <li>• Al Mankhool: AED 1/hour</li>
                        </ul>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold">Operating Hours</h4>
                      <p className="text-sm text-muted-foreground">
                        <strong>Weekdays:</strong> 8:00 AM - 10:00 PM<br />
                        <strong>Weekends:</strong> 8:00 AM - 12:00 AM (Friday-Saturday)<br />
                        <strong>Free parking:</strong> During non-operating hours and public holidays
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Prohibited Parking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Fire hydrant areas (5m radius)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Bus stops and taxi stands</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Loading/unloading zones</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Disabled parking (without permit)</span>
                        </li>
                      </ul>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Double parking or blocking traffic</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Pedestrian crossings</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Highway shoulders</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Private property without permission</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Penalties & Fines */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Penalties & Fines</h2>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Traffic Violation Fines (2024)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 font-semibold">Violation</th>
                            <th className="text-center py-2 font-semibold">Fine (AED)</th>
                            <th className="text-center py-2 font-semibold">Black Points</th>
                            <th className="text-center py-2 font-semibold">Vehicle Impound</th>
                          </tr>
                        </thead>
                        <tbody className="space-y-2">
                          <tr className="border-b">
                            <td className="py-2">Exceeding speed limit by 1-20 km/h</td>
                            <td className="text-center py-2">300</td>
                            <td className="text-center py-2">-</td>
                            <td className="text-center py-2">-</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Exceeding speed limit by 21-30 km/h</td>
                            <td className="text-center py-2">600</td>
                            <td className="text-center py-2">3</td>
                            <td className="text-center py-2">-</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Exceeding speed limit by 31-40 km/h</td>
                            <td className="text-center py-2">700</td>
                            <td className="text-center py-2">6</td>
                            <td className="text-center py-2">-</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Exceeding speed limit by 41-50 km/h</td>
                            <td className="text-center py-2">1,000</td>
                            <td className="text-center py-2">6</td>
                            <td className="text-center py-2">15 days</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Exceeding speed limit by 51-60 km/h</td>
                            <td className="text-center py-2">1,500</td>
                            <td className="text-center py-2">12</td>
                            <td className="text-center py-2">30 days</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Running red light</td>
                            <td className="text-center py-2">1,000</td>
                            <td className="text-center py-2">12</td>
                            <td className="text-center py-2">30 days</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Using mobile phone while driving</td>
                            <td className="text-center py-2">800</td>
                            <td className="text-center py-2">4</td>
                            <td className="text-center py-2">-</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">Parking in disabled space</td>
                            <td className="text-center py-2">1,000</td>
                            <td className="text-center py-2">6</td>
                            <td className="text-center py-2">-</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-red-50 border-red-200">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-red-800 mb-2">Black Points System</h4>
                    <p className="text-sm text-red-700 mb-2">
                      Accumulating 24 black points within one year results in license suspension:
                    </p>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• First time: 3 months suspension</li>
                      <li>• Second time: 6 months suspension</li>
                      <li>• Third time: 1 year suspension</li>
                      <li>• Points reset after one year of good driving</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Safety Requirements */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Safety Requirements</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-5 w-5" />
                      <span>Vehicle Safety Standards</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Mandatory Equipment</h4>
                      <ul className="text-sm space-y-1">
                        <li>✓ Valid registration and insurance</li>
                        <li>✓ Seatbelts for all passengers</li>
                        <li>✓ Child safety seats (under 4 years)</li>
                        <li>✓ Fire extinguisher</li>
                        <li>✓ First aid kit</li>
                        <li>✓ Warning triangle</li>
                        <li>✓ Spare tire and tools</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Driver Requirements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Legal Requirements</h4>
                      <ul className="text-sm space-y-1">
                        <li>✓ Valid UAE or International license</li>
                        <li>✓ Minimum age: 18 years</li>
                        <li>✓ No alcohol tolerance (0% BAC)</li>
                        <li>✓ Emirates ID for residents</li>
                        <li>✓ Passport for tourists</li>
                        <li>✓ Eye test certificate (if required)</li>
                        <li>✓ Medical fitness certificate</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Annual Vehicle Testing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    All vehicles must pass annual safety inspections at authorized RTA centers:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold mb-1">Private Cars</h4>
                      <p>Every 2 years (first 5 years), then annually</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Commercial Vehicles</h4>
                      <p>Annually from year 1</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Motorcycles</h4>
                      <p>Every 2 years (first 3 years), then annually</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Tourist Driver Guidelines */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Tourist Driver Guidelines</h2>
              
              <div className="space-y-4">
                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">International Driving Permits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-green-800">Accepted Countries</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• GCC countries (direct license use)</li>
                          <li>• USA, Canada, Australia</li>
                          <li>• UK and most EU countries</li>
                          <li>• Japan, South Korea, Singapore</li>
                          <li>• Must have International Driving Permit</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-green-800">Required Documents</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Original home country license</li>
                          <li>• International Driving Permit (IDP)</li>
                          <li>• Passport with valid UAE entry</li>
                          <li>• Valid credit card for deposits</li>
                          <li>• Rental agreement from licensed company</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Important Tourist Reminders</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Navigation & Roads</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Right-hand traffic system</li>
                          <li>• GPS navigation highly recommended</li>
                          <li>• <Link href="/tourist-routes" className="text-blue-600 hover:underline">Popular tourist routes</Link></li>
                          <li>• Download RTA Dubai app for payments</li>
                          <li>• Salik (toll) gates on major highways</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Cultural Considerations</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Courtesy to local drivers expected</li>
                          <li>• Flash lights to thank other drivers</li>
                          <li>• Avoid aggressive driving behaviors</li>
                          <li>• Respect prayer times (traffic increases)</li>
                          <li>• Friday afternoon traffic patterns differ</li>
                        </ul>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div>
                      <h4 className="font-semibold mb-2">Rental Car Tips</h4>
                      <p className="text-sm text-muted-foreground">
                        Check our <Link href="/quality-standards" className="text-blue-600 hover:underline">road quality standards</Link> 
                        guide to understand Dubai's excellent road infrastructure. All major car rental companies 
                        provide vehicles that meet Dubai's safety standards. For detailed information about 
                        <Link href="/about-roads" className="text-blue-600 hover:underline"> Dubai's road network</Link>, 
                        visit our comprehensive overview.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Emergency Contact Information */}
            <section className="space-y-6">
              <h2 className="text-3xl font-display font-bold">Emergency Contact Information</h2>
              
              <Card className="bg-red-50 border-red-200">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <Phone className="h-8 w-8 text-red-600 mx-auto mb-2" />
                      <h4 className="font-semibold text-red-800 mb-1">Police Emergency</h4>
                      <p className="text-2xl font-bold text-red-600">999</p>
                    </div>
                    <div className="text-center">
                      <Phone className="h-8 w-8 text-red-600 mx-auto mb-2" />
                      <h4 className="font-semibold text-red-800 mb-1">Ambulance</h4>
                      <p className="text-2xl font-bold text-red-600">998</p>
                    </div>
                    <div className="text-center">
                      <Phone className="h-8 w-8 text-red-600 mx-auto mb-2" />
                      <h4 className="font-semibold text-red-800 mb-1">Dubai Police</h4>
                      <p className="text-2xl font-bold text-red-600">901</p>
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-2 text-sm text-red-700">
                    <p><strong>RTA Customer Service:</strong> 8009090</p>
                    <p><strong>Dubai Municipality:</strong> 800900</p>
                    <p><strong>Traffic Accident Reporting:</strong> Download Dubai Police app or call 901</p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Official Resources */}
            <section className="space-y-4">
              <h2 className="text-3xl font-display font-bold">Official Resources</h2>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">RTA Official Links</h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <a 
                            href="https://www.rta.ae/wps/portal/rta/ae/home/rta-services/service-details?serviceId=1901005" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>Traffic Rules & Regulations</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                        <li>
                          <a 
                            href="https://www.rta.ae/wps/portal/rta/ae/home/rta-services/channels/dubai-drive-app" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>Dubai Drive App</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                        <li>
                          <a 
                            href="https://www.rta.ae/wps/portal/rta/ae/home/rta-services/service-details?serviceId=2501001" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>Parking Information</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">UAE Government Portals</h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <a 
                            href="https://u.ae/en/information-and-services/transportation/driving/traffic-fines-and-violations" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>UAE.gov Traffic Fines</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                        <li>
                          <a 
                            href="https://u.ae/en/information-and-services/transportation/driving/driving-licence-in-the-uae" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>Driving License Information</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                        <li>
                          <a 
                            href="https://www.dubaipolice.gov.ae/wps/portal/home/services/individualservicescontent/trafficviolationinquiry" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center space-x-1"
                          >
                            <span>Check Traffic Fines</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Reference */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Reference</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-semibold text-sm mb-1">Emergency Numbers</h4>
                  <p className="text-xs text-muted-foreground">Police: 999 | Ambulance: 998</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold text-sm mb-1">Speed Buffer</h4>
                  <p className="text-xs text-muted-foreground">20 km/h above limit before fines</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold text-sm mb-1">Black Points Limit</h4>
                  <p className="text-xs text-muted-foreground">24 points = license suspension</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold text-sm mb-1">Zero Tolerance</h4>
                  <p className="text-xs text-muted-foreground">No alcohol allowed (0% BAC)</p>
                </div>
              </CardContent>
            </Card>

            {/* Related Pages */}
            <Card>
              <CardHeader>
                <CardTitle>Related Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link 
                  href="/tourist-routes" 
                  className="block text-sm text-blue-600 hover:underline"
                >
                  → Popular Tourist Routes
                </Link>
                <Link 
                  href="/about-roads" 
                  className="block text-sm text-blue-600 hover:underline"
                >
                  → Dubai Road Network Overview
                </Link>
                <Link 
                  href="/quality-standards" 
                  className="block text-sm text-blue-600 hover:underline"
                >
                  → Road Quality & Safety Standards
                </Link>
              </CardContent>
            </Card>

            {/* Latest Updates */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Updates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Badge variant="secondary" className="text-xs mb-1">Jan 2024</Badge>
                  <p className="text-xs">Updated fine structure and black points system</p>
                </div>
                <div>
                  <Badge variant="secondary" className="text-xs mb-1">Dec 2023</Badge>
                  <p className="text-xs">New parking zones added in Business Bay</p>
                </div>
              </CardContent>
            </Card>

            {/* Mobile Apps */}
            <Card>
              <CardHeader>
                <CardTitle>Helpful Mobile Apps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <p className="font-semibold">RTA Dubai</p>
                  <p className="text-xs text-muted-foreground">Parking payments, Nol cards</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Dubai Police</p>
                  <p className="text-xs text-muted-foreground">Report incidents, check fines</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Careem/Uber</p>
                  <p className="text-xs text-muted-foreground">Alternative transportation</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}