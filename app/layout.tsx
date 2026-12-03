import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Kalam } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" });
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

const SITE = "https://gaurav21s-aiml.vercel.app";
const DESCRIPTION =
  "Senior AI Engineer working on agentic RAG, LLM pipelines and AI agents. Projects with architecture diagrams, experience and writing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Gaurav Shrivastav · Senior AI Engineer",
  description: DESCRIPTION,
  authors: [{ name: "Gaurav Shrivastav" }],
  keywords: ["AI Engineer", "RAG", "LangGraph", "AI agents", "LLM", "Generative AI", "Gaurav Shrivastav"],
  openGraph: {
    type: "website",
    url: SITE,
    title: "Gaurav Shrivastav · Senior AI Engineer",
    description: DESCRIPTION,
    siteName: "Gaurav Shrivastav",
  },
  twitter: { card: "summary_large_image", creator: "@gaurav_21s", title: "Gaurav Shrivastav · Senior AI Engineer", description: DESCRIPTION },
  alternates: { canonical: SITE },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfa",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gaurav Shrivastav",
  jobTitle: "Senior AI Engineer",
  worksFor: { "@type": "Organization", name: "Santa Fe Research Pvt. Ltd." },
  url: SITE,
  image: `${SITE}/profile-2026.jpg`,
  sameAs: [
    "https://www.linkedin.com/in/gaurav-shrivastav-gs/",
    "https://github.com/gaurav21s",
    "https://medium.com/@gaurav21s",
    "https://x.com/gaurav_21s",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${kalam.variable}`}>
      <body>
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
