import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Clock, Calendar, ExternalLink, Printer, Eye } from 'lucide-react';

interface Breadcrumb {
  label: string;
  href: string;
}

interface RelatedLink {
  title: string;
  href: string;
  description?: string;
}

interface ExternalSource {
  title: string;
  href: string;
  domain: string;
}

interface NewsTeaser {
  title: string;
  href: string;
  date: string;
  category?: string;
}

interface ContentPageProps {
  title: string;
  subtitle?: string;
  canonical?: string;
  articleBodyHTML?: string;
  breadcrumbs?: Breadcrumb[];
  heroImage?: {
    src: string;
    alt: string;
    caption?: string;
  };
  relatedLinks?: RelatedLink[];
  externalSourcesList?: ExternalSource[];
  newsTeaser?: NewsTeaser[];
  meta?: {
    lastUpdated?: string;
    readingTime?: string;
    author?: string;
    publishDate?: string;
  };
  className?: string;
  children?: React.ReactNode;
}

export default function ContentPage({
  title,
  subtitle,
  articleBodyHTML,
  breadcrumbs = [],
  heroImage,
  relatedLinks = [],
  externalSourcesList = [],
  newsTeaser = [],
  meta,
  className = "",
  children
}: ContentPageProps) {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      {/* Structured Data Script */}
      {meta && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": title,
              "description": subtitle,
              "author": {
                "@type": "Organization",
                "name": meta?.author || "Dubai Roads Authority"
              },
              "datePublished": meta?.publishDate,
              "dateModified": meta?.lastUpdated,
              "mainEntityOfPage": {
                "@type": "WebPage"
              }
            })
          }}
        />
      )}

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span>/</span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-foreground font-medium">{crumb.label}</span>
                  ) : (
                    <a href={crumb.href} className="hover:text-foreground transition-colors">
                      {crumb.label}
                    </a>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Column */}
          <article className="lg:col-span-3">
            {/* Header Section */}
            <header className="mb-8">
              <h1 className="text-4xl font-display font-bold text-foreground mb-4 leading-tight">
                {title}
              </h1>
              
              {subtitle && (
                <h2 className="text-xl font-display font-medium text-muted-foreground mb-6 leading-relaxed">
                  {subtitle}
                </h2>
              )}

              {/* Meta Information Row */}
              {meta && (
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  {meta.lastUpdated && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Updated {meta.lastUpdated}</span>
                    </div>
                  )}
                  {meta.readingTime && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{meta.readingTime} min read</span>
                    </div>
                  )}
                  {meta.author && (
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>By {meta.author}</span>
                    </div>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrint}
                    className="ml-auto"
                  >
                    <Printer className="h-4 w-4 mr-1" />
                    Print
                  </Button>
                </div>
              )}

              <Separator className="mb-8" />
            </header>

            {/* Hero Image */}
            {heroImage && (
              <figure className="mb-8">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  className="w-full h-64 md:h-80 object-cover rounded-lg border"
                  loading="lazy"
                />
                {heroImage.caption && (
                  <figcaption className="text-sm text-muted-foreground mt-2 text-center italic">
                    {heroImage.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Article Body - Only render if articleBodyHTML is provided */}
            {articleBodyHTML && (
              <div 
                className="prose prose-lg max-w-none
                  prose-headings:font-display prose-headings:text-foreground
                  prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4
                  prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-3
                  prose-h4:text-lg prose-h4:font-medium prose-h4:mt-4 prose-h4:mb-2
                  prose-p:text-foreground prose-p:leading-relaxed prose-p:mb-4
                  prose-a:text-foreground prose-a:underline prose-a:decoration-brand
                  prose-strong:text-foreground prose-strong:font-semibold
                  prose-ul:text-foreground prose-ol:text-foreground
                  prose-li:text-foreground prose-li:mb-1
                  prose-blockquote:border-l-4 prose-blockquote:border-brand
                  prose-blockquote:bg-accent prose-blockquote:p-4 prose-blockquote:rounded-r-lg
                  prose-img:rounded-lg prose-img:border prose-img:w-full
                  prose-table:text-sm prose-table:border-collapse
                  prose-th:bg-muted prose-th:p-3 prose-th:text-left prose-th:font-semibold
                  prose-td:p-3 prose-td:border-t prose-td:border-border"
                dangerouslySetInnerHTML={{ __html: articleBodyHTML }}
              />
            )}

            {/* Children content - for JSX content */}
            {children && (
              <div className="mb-8">
                {children}
              </div>
            )}

            {/* Responsive Map/Infographic Placeholder */}
            <div className="mt-12 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-display">Interactive Map</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-64 md:h-80 bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Map or infographic would be embedded here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </article>

          {/* Sidebar Column */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Related Sections */}
            {relatedLinks.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-display">Related Sections</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedLinks.map((link, index) => (
                    <div key={index}>
                      <a
                        href={link.href}
                        className="block text-sm font-medium text-foreground hover:text-brand transition-colors"
                      >
                        {link.title}
                      </a>
                      {link.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {link.description}
                        </p>
                      )}
                      {index < relatedLinks.length - 1 && (
                        <Separator className="mt-3" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Latest News Teasers */}
            {newsTeaser.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-display">Latest Updates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {newsTeaser.slice(0, 3).map((news, index) => (
                    <div key={index}>
                      <a
                        href={news.href}
                        className="block text-sm font-medium text-foreground hover:text-brand transition-colors mb-1"
                      >
                        {news.title}
                      </a>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <time>{news.date}</time>
                        {news.category && (
                          <>
                            <span>•</span>
                            <Badge variant="secondary" className="text-xs px-2 py-0">
                              {news.category}
                            </Badge>
                          </>
                        )}
                      </div>
                      {index < Math.min(newsTeaser.length, 3) - 1 && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* External Sources */}
            {externalSourcesList.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-display">Trusted Sources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {externalSourcesList.slice(0, 3).map((source, index) => (
                    <div key={index}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 text-sm font-medium text-foreground hover:text-brand transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="block">{source.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {source.domain}
                          </span>
                        </div>
                      </a>
                      {index < Math.min(externalSourcesList.length, 3) - 1 && (
                        <Separator className="mt-3" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Quick Navigation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-display">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                  <a href="/traffic-rules" className="flex-1 text-left">
                    Traffic Rules
                  </a>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                  <a href="/tourist-routes" className="flex-1 text-left">
                    Tourist Routes
                  </a>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                  <a href="/quality-standards" className="flex-1 text-left">
                    Quality Standards
                  </a>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                  <a href="/future-projects" className="flex-1 text-left">
                    Future Projects
                  </a>
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}