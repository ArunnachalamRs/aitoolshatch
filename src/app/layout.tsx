
import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://aitoolshatch.online"),

  title: {
    default: "AIToolsHatch - Discover the Best AI Tools",
    template: "%s | AIToolsHatch",
  },

  description:
    "Discover and explore AI tools for writing, coding, image generation, video, audio, automation, research and productivity.",

  applicationName: "AIToolsHatch",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "https://aitoolshatch.online",
    siteName: "AIToolsHatch",
    title: "AIToolsHatch - Discover the Best AI Tools",
    description:
      "Explore AI tools across multiple categories.",
  },

  robots: {
    index: true,
    follow: true,
  },
  other: {
    "impact-site-verification":
      "5153eeca-5d81-42b2-8523-0c147d7930bc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-1CT4E5PG0Y"
  strategy="afterInteractive"
/>

<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-1CT4E5PG0Y');
  `}
</Script>
        {children}</body>
    </html>
  );
}
