
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import HomePageClient from "../components/HomePageClient";

export const metadata: Metadata = {
  metadataBase: new URL("https://aitoolshatch.online"),

  title:
    "AIToolsHatch – Best AI Tools Directory | Free AI Websites",

  description:
    "Discover the best AI tools and websites in one place. Explore AI chatbots, video generators, image generators, writing, coding and productivity tools. Find free and paid AI tools.",

  keywords: [
    "AI tools",
    "free AI tools",
    "best AI tools",
    "AI tools directory",
    "AI tools website",
    "AI websites",
    "free AI websites",
    "best AI websites",
    "AI tools list",
    "online AI tools",
    "AI chatbot tools",
    "AI video generator",
    "AI image generator",
    "AI writing tools",
    "AI coding tools",
    "AI productivity tools",
    "artificial intelligence tools",
    "free online AI tools",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "AIToolsHatch – Discover the Best AI Tools",
    description:
      "Explore free and paid AI websites for video, images, writing, coding and productivity.",
    url: "https://aitoolshatch.online/",
    siteName: "AIToolsHatch",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AIToolsHatch – Best AI Tools Directory",
    description:
      "Discover useful AI tools and websites across multiple categories.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AIToolsHatch",
  url: "https://aitoolshatch.online/",
  description:
    "An online directory for discovering artificial intelligence tools and websites.",
  inLanguage: "en",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main>
        <HomePageClient />
      </main>
    </>
  );
}
