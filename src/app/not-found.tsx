import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Home, MapPin, BookOpen, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
          {/* Error Code */}
          <div className="text-center space-y-4">
            <h1 className="text-9xl font-display font-800 text-muted-foreground/30">
              404
            </h1>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-display font-800 text-foreground">
                Page Not Found
              </h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                The page you're looking for doesn't exist or has been moved to a new location.
              </p>
            </div>
          </div>

          {/* Navigation Card */}
          <Card className="w-full max-w-2xl">
            <CardContent className="p-8">
              <h3 className="text-xl font-display font-700 text-foreground mb-6 text-center">
                Let's get you back on track
              </h3>
              
              <div className="grid gap-4 md:grid-cols-3">
                <Link href="/" className="group">
                  <div className="flex items-center p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors duration-200">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mr-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                      <Home size={20} />
                    </div>
                    <div>
                      <div className="font-display font-600 text-sm text-foreground">
                        Home
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Main page
                      </div>
                    </div>
                    <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                  </div>
                </Link>

                <Link href="/roads" className="group">
                  <div className="flex items-center p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors duration-200">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mr-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="font-display font-600 text-sm text-foreground">
                        Roads
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Road quality info
                      </div>
                    </div>
                    <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                  </div>
                </Link>

                <Link href="/traffic-rules" className="group">
                  <div className="flex items-center p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors duration-200">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mr-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <div className="font-display font-600 text-sm text-foreground">
                        Traffic Rules
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Rules & regulations
                      </div>
                    </div>
                    <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                  </div>
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/">
                    <Button size="lg" className="w-full sm:w-auto">
                      <Home size={18} className="mr-2" />
                      Return Home
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Contact Support
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Help */}
          <div className="text-center max-w-lg">
            <p className="text-sm text-muted-foreground">
              If you believe this is an error or you were directed here from another page, 
              please <Link href="/contact" className="text-primary hover:underline">contact our support team</Link> for assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}