import type { Metadata, Viewport } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: {
    template: "%s | Dubai Roads Review",
    default: "Dubai Roads Review - Your Guide to Dubai's Road Infrastructure"
  },
  description: "Comprehensive information about Dubai's road infrastructure, quality standards, traffic rules, tourist routes, and future transportation projects. Your trusted source for Dubai road network insights.",
  keywords: [
    "Dubai roads",
    "UAE traffic rules", 
    "Dubai infrastructure",
    "RTA Dubai",
    "Dubai tourist routes",
    "UAE road quality",
    "Dubai transportation",
    "Sheikh Zayed Road",
    "Dubai road projects",
    "Dubai driving guide"
  ],
  authors: [{ name: "Dubai Roads Review Team" }],
  creator: "Dubai Roads Review",
  publisher: "Dubai Roads Review",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-favicon-design-for-dubai-ro-f213d288-20250904122929.jpg",
        sizes: "32x32",
        type: "image/jpeg",
      },
      {
        url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-favicon-design-for-dubai-ro-f213d288-20250904122929.jpg",
        sizes: "16x16",
        type: "image/jpeg",
      }
    ],
    apple: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-favicon-design-for-dubai-ro-f213d288-20250904122929.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dubairoadreview.com",
    title: "Dubai Roads Review - Your Guide to Dubai's Road Infrastructure",
    description: "Comprehensive information about Dubai's road infrastructure, quality standards, traffic rules, tourist routes, and future transportation projects.",
    siteName: "Dubai Roads Review",
    images: [
      {
        url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-favicon-design-for-dubai-ro-f213d288-20250904122929.jpg",
        width: 1200,
        height: 630,
        alt: "Dubai Roads Review - Your Guide to Dubai's Road Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Roads Review - Your Guide to Dubai's Road Infrastructure",
    description: "Comprehensive information about Dubai's road infrastructure, quality standards, traffic rules, tourist routes, and future transportation projects.",
    images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-favicon-design-for-dubai-ro-f213d288-20250904122929.jpg"],
  },
  verification: {
    google: "google-site-verification-code-here",
  },
  alternates: {
    canonical: "https://dubairoadreview.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}