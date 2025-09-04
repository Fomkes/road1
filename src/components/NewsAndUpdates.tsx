"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Newspaper, 
  LayoutList, 
  Rss, 
  ChevronRight, 
  ArrowRight, 
  ExternalLink,
  Quote
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: "Infrastructure" | "Policy" | "Projects";
  thumbnail: string;
  slug: string;
  author: string;
  readTime: number;
  tags: string[];
  externalSources: { title: string; url: string }[];
  relatedPosts: string[];
}

interface NewsAndUpdatesProps {
  className?: string;
}

const mockArticles: Article[] = [
  {
    id: "1",
    title: "Dubai Roads Authority Announces Major Infrastructure Upgrades for 2024",
    excerpt: "The RTA has unveiled comprehensive plans to enhance road quality across Dubai's major thoroughfares, focusing on smart traffic management and sustainable materials.",
    content: `
      <h2>Major Infrastructure Investment</h2>
      <p>Dubai Roads and Transport Authority (RTA) has announced a significant investment in road infrastructure improvements scheduled throughout 2024. This comprehensive initiative represents one of the largest modernization efforts in the emirate's recent history.</p>
      
      <h3>Key Focus Areas</h3>
      <p>The upgrade program targets several critical areas including Sheikh Zayed Road, Al Khail Road, and Dubai Marina's internal road network. These improvements will incorporate cutting-edge materials and smart traffic management systems.</p>
      
      <h3>Sustainable Materials Initiative</h3>
      <p>A major component of this upgrade involves the implementation of recycled asphalt materials and eco-friendly road surfaces that can withstand Dubai's extreme weather conditions while reducing environmental impact.</p>
      
      <h2>Expected Timeline and Impact</h2>
      <p>Construction phases are expected to begin in Q2 2024, with completion targeted for early 2025. The RTA has coordinated with Dubai Municipality to minimize traffic disruption during peak construction periods.</p>
    `,
    date: "2024-01-15",
    category: "Infrastructure",
    thumbnail: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop",
    slug: "dubai-rta-infrastructure-upgrades-2024",
    author: "Dubai Transport News",
    readTime: 4,
    tags: ["RTA", "Infrastructure", "Smart Traffic"],
    externalSources: [
      { title: "Official RTA Announcement", url: "https://www.rta.ae" },
      { title: "Gulf News Coverage", url: "https://gulfnews.com" }
    ],
    relatedPosts: ["2", "3"]
  },
  {
    id: "2",
    title: "New Policy Framework for Road Quality Assessment Implemented",
    excerpt: "Dubai Municipality introduces standardized metrics for evaluating road conditions, establishing baseline quality standards for all major and secondary roads throughout the emirate.",
    content: `
      <h2>Standardized Assessment Framework</h2>
      <p>Dubai Municipality has implemented a comprehensive policy framework for road quality assessment that will serve as the foundation for ongoing maintenance and improvement initiatives across the emirate.</p>
      
      <h3>Quality Metrics and Standards</h3>
      <p>The new framework establishes clear metrics for surface smoothness, drainage efficiency, and structural integrity. These standards will be applied consistently across all road categories, from major highways to residential streets.</p>
      
      <h2>Implementation Timeline</h2>
      <p>The assessment program will roll out in phases, beginning with high-traffic corridors and expanding to residential areas over the coming months.</p>
    `,
    date: "2024-01-10",
    category: "Policy",
    thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop",
    slug: "road-quality-assessment-policy-framework",
    author: "Municipal Affairs Reporter",
    readTime: 3,
    tags: ["Policy", "Assessment", "Standards"],
    externalSources: [
      { title: "Dubai Municipality", url: "https://www.dm.gov.ae" }
    ],
    relatedPosts: ["1", "4"]
  },
  {
    id: "3",
    title: "Smart Road Project Launches in Downtown Dubai",
    excerpt: "Revolutionary smart road technology is being tested on a 2-kilometer stretch in Downtown Dubai, featuring embedded sensors and real-time traffic optimization capabilities.",
    content: `
      <h2>Innovative Technology Integration</h2>
      <p>The Downtown Dubai smart road pilot project represents a significant leap forward in urban transportation infrastructure, incorporating Internet of Things (IoT) sensors and artificial intelligence.</p>
      
      <h3>Real-Time Monitoring Capabilities</h3>
      <p>The smart road system continuously monitors traffic flow, weather conditions, and surface wear, automatically adjusting traffic signals and providing real-time data to city planners.</p>
      
      <h2>Future Expansion Plans</h2>
      <p>Based on the success of this pilot project, similar technology will be gradually implemented across other major routes in Dubai, creating an integrated smart transportation network.</p>
    `,
    date: "2024-01-08",
    category: "Projects",
    thumbnail: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=400&h=250&fit=crop",
    slug: "smart-road-project-downtown-dubai",
    author: "Technology Infrastructure Team",
    readTime: 5,
    tags: ["Smart Technology", "IoT", "Downtown"],
    externalSources: [
      { title: "Smart Dubai Initiative", url: "https://www.smartdubai.ae" }
    ],
    relatedPosts: ["1", "2"]
  },
  {
    id: "4",
    title: "Road Maintenance Schedule Updates for Winter 2024",
    excerpt: "Comprehensive maintenance schedule released for Dubai's road network during the winter months, prioritizing high-traffic areas and tourist destinations for optimal surface conditions.",
    content: `
      <h2>Winter Maintenance Strategy</h2>
      <p>Dubai's road maintenance program has been strategically scheduled to take advantage of cooler winter months, ensuring minimal disruption while maximizing the effectiveness of repair and upgrade work.</p>
      
      <h3>Priority Areas</h3>
      <p>The maintenance schedule prioritizes tourist destinations, major business districts, and high-traffic residential areas to ensure optimal road conditions during peak visitor season.</p>
      
      <h2>Community Impact</h2>
      <p>Residents and businesses will be notified in advance of scheduled maintenance work, with alternative routes clearly marked and traffic management systems in place.</p>
    `,
    date: "2024-01-05",
    category: "Infrastructure",
    thumbnail: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=250&fit=crop",
    slug: "road-maintenance-schedule-winter-2024",
    author: "Maintenance Operations",
    readTime: 3,
    tags: ["Maintenance", "Winter", "Schedule"],
    externalSources: [],
    relatedPosts: ["1", "3"]
  }
];

const categories = ["All", "Infrastructure", "Policy", "Projects"];

export default function NewsAndUpdates({ className }: NewsAndUpdatesProps) {
  const [view, setView] = useState<"list" | "article">("list");
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const articlesPerPage = 6;

  const filteredArticles = mockArticles.filter(article => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = filteredArticles.slice(startIndex, startIndex + articlesPerPage);

  const handleArticleClick = (article: Article) => {
    setCurrentArticle(article);
    setView("article");
  };

  const handleBackToList = () => {
    setView("list");
    setCurrentArticle(null);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setEmail("");
    setIsLoading(false);
    // Could add toast notification here
  };

  const getRelatedArticles = (relatedIds: string[]) => {
    return mockArticles.filter(article => relatedIds.includes(article.id));
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (view === "article" && currentArticle) {
    return (
      <div className={className}>
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={handleBackToList}
            className="mb-6 hover:bg-secondary"
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            Back to News & Updates
          </Button>

          <article className="max-w-4xl">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4">
                {currentArticle.category}
              </Badge>
              <h1 className="text-4xl font-bold mb-4 leading-tight">
                {currentArticle.title}
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground mb-6">
                <span>{currentArticle.author}</span>
                <span>•</span>
                <span>{new Date(currentArticle.date).toLocaleDateString()}</span>
                <span>•</span>
                <span>{currentArticle.readTime} min read</span>
              </div>
            </div>

            <div className="mb-8">
              <Image
                src={currentArticle.thumbnail}
                alt={currentArticle.title}
                width={800}
                height={400}
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>

            {currentArticle.content && (
              <div 
                className="prose prose-lg max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: currentArticle.content }}
              />
            )}

            {currentArticle.externalSources.length > 0 && (
              <div className="mb-8 p-6 bg-muted rounded-lg">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  External Sources
                </h3>
                <ul className="space-y-2">
                  {currentArticle.externalSources.map((source, index) => (
                    <li key={index}>
                      <a 
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center"
                      >
                        {source.title}
                        <ExternalLink className="w-4 h-4 ml-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Share this article</h3>
              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(shareUrl)}
                >
                  Copy Link
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  asChild
                >
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(currentArticle.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Share on Twitter
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  asChild
                >
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Share on LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            {currentArticle.relatedPosts.length > 0 && (
              <div className="border-t pt-8">
                <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {getRelatedArticles(currentArticle.relatedPosts).map((relatedArticle) => (
                    <Card 
                      key={relatedArticle.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleArticleClick(relatedArticle)}
                    >
                      <CardContent className="p-4">
                        <Image
                          src={relatedArticle.thumbnail}
                          alt={relatedArticle.title}
                          width={300}
                          height={150}
                          className="w-full h-32 object-cover rounded mb-4"
                        />
                        <Badge variant="secondary" className="mb-2">
                          {relatedArticle.category}
                        </Badge>
                        <h4 className="font-semibold mb-2 line-clamp-2">
                          {relatedArticle.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {new Date(relatedArticle.date).toLocaleDateString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Newspaper className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold">News & Updates</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Stay informed about the latest developments in Dubai's road infrastructure, 
          policy changes, and improvement projects.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="/rss.xml" className="flex items-center gap-2">
                <Rss className="w-4 h-4" />
                RSS Feed
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCategory(category);
                setCurrentPage(1);
              }}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {currentArticles.length === 0 ? (
        <div className="text-center py-12">
          <LayoutList className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentArticles.map((article) => (
              <Card 
                key={article.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 group"
                onClick={() => handleArticleClick(article)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <Image
                      src={article.thumbnail}
                      alt={article.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Badge 
                      variant="secondary" 
                      className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm"
                    >
                      {article.category}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{new Date(article.date).toLocaleDateString()}</span>
                      <span>{article.readTime} min read</span>
                    </div>
                    <div className="flex items-center mt-4 text-primary group-hover:translate-x-1 transition-transform">
                      <span className="text-sm font-medium">Read more</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mb-8">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      <Separator className="my-8" />

      <div className="bg-accent/50 rounded-lg p-6">
        <div className="max-w-md mx-auto text-center">
          <Quote className="w-8 h-8 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Subscribe to receive the latest news and updates about Dubai's road infrastructure directly in your inbox.
          </p>
          <form onSubmit={handleEmailSubmit} className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "..." : "Subscribe"}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            We respect your privacy and won't spam you.
          </p>
        </div>
      </div>
    </div>
  );
}