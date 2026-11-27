import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd, orgSchema, websiteSchema } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

// One editorial family: normal width for reading, extra-wide and heavy for headlines.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Levify: AI Development, AI SEO, VoIP & Real Estate CRM",
    template: "%s | Levify",
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["custom AI development", "AI agents", "AI SEO", "GEO", "AEO", "VoIP", "cloud phone system", "WebX", "real estate CRM"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: "Levify: Hire once, works forever",
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Levify: Hire once, works forever", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <JsonLd data={[orgSchema, websiteSchema]} />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
