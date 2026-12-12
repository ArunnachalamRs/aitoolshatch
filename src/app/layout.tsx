
import type { Metadata } from "next";
import "./globals.css";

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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
