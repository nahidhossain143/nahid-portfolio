import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { education, profile } from "@/data/profile";
import { publications } from "@/data/publications";
import { Providers } from "@/components/layout/Providers";
import { NahidChatbot } from "@/components/chatbot/NahidChatbot";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  applicationName: profile.name,
  title: {
    default: `${profile.name} · Software Engineer & Computer Science Researcher`,
    template: `%s · ${profile.name}`,
  },
  description: profile.description,
  keywords: [
    "Md Nahid Hossain",
    "Md. Nahid Hossain",
    "Nahid Hossain",
    "মোঃ নাহিদ হোসেন",
    "Md Nahid Hossain Portfolio",
    "Md Nahid Hossain AUST",
    "Nahid Hossain AUST",
    "Ahsanullah University of Science and Technology",
    "AUST CSE",
    "Software Engineer Bangladesh",
    "TrustStream",
    "C2PA Media Provenance",
    "Hyperledger Fabric",
    "Cross-Chain Revocation",
    "Bengali RAG",
    "Full-Stack Developer Bangladesh",
    "Blockchain Researcher Dhaka",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Md Nahid",
    lastName: "Hossain",
    username: profile.githubUser,
    locale: "en_US",
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} · Software Engineer & Computer Science Researcher`,
    description: profile.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · Software Engineer & Computer Science Researcher`,
    description: profile.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
  ],
  width: "device-width",
  initialScale: 1,
};

const structuredDataJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: profile.name,
      alternateName: ["Nahid Hossain", "Md. Nahid Hossain", `${profile.name} Portfolio`],
      description: profile.description,
      inLanguage: "en-US",
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#profilepage`,
      url: profile.siteUrl,
      name: `${profile.name} · Software Engineer & Computer Science Researcher`,
      description: profile.description,
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
      about: { "@id": `${profile.siteUrl}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      givenName: "Md Nahid",
      familyName: "Hossain",
      alternateName: [
        "Md. Nahid Hossain",
        "Nahid Hossain",
        "M. N. Hossain",
        "N. Hossain",
        "মোঃ নাহিদ হোসেন",
      ],
      url: profile.siteUrl,
      image: `${profile.siteUrl}${profile.photo.src}`,
      email: profile.email,
      telephone: "+8801970392161",
      jobTitle: profile.tagline,
      description: profile.description,
      nationality: {
        "@type": "Country",
        name: "Bangladesh",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education.school,
        alternateName: education.schoolShort,
        sameAs: "https://www.aust.edu",
      },
      knowsLanguage: ["bn", "en", "hi"],
      knowsAbout: [
        "Blockchain",
        "Hyperledger Fabric",
        "Hyperledger Besu",
        "C2PA Media Provenance",
        "Verifiable Credentials",
        "Retrieval-Augmented Generation",
        "Bengali Natural Language Processing",
        "LLM Agents",
        "Full-Stack Web Development",
        "Next.js",
        "TypeScript",
      ],
      sameAs: [profile.github, profile.linkedin],
    },
    ...publications
      .filter((p) => p.venue !== null)
      .map((p) => ({
        "@type": "ScholarlyArticle",
        "@id": `${profile.siteUrl}/#publication-${p.id}`,
        headline: p.title,
        name: p.title,
        author: { "@id": `${profile.siteUrl}/#person` },
        datePublished: `${p.year}`,
        publisher: { "@type": "Organization", name: "IEEE" },
        isPartOf: { "@type": "PublicationIssue", name: p.venue },
        abstract: p.summary,
        keywords: p.keywords.join(", "),
        ...(p.repoUrl ? { codeRepository: p.repoUrl } : {}),
      })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      {/* Browser extensions add attributes to <body> before React hydrates. */}
      <body suppressHydrationWarning className="min-h-dvh bg-bg text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-bg"
        >
          Skip to main content
        </a>
        <Providers>
          {children}
          <NahidChatbot />
        </Providers>
      </body>
    </html>
  );
}
