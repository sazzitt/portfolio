import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { TransitionProvider } from "@/components/layout/TransitionContext";
import Preloader from "@/components/layout/Preloader";
import FloatingNav from "@/components/layout/FloatingNav";
import { AUTHOR_FULL_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
    template: "%s | Sajit Thakur",
  },
  description:
    "Portfolio of Sajit Thakur (Thakur Sajit Sanjay) — Computer Science Engineering Student and AI/ML & Software Development Enthusiast building intelligent AI systems and Next.js web applications.",
  applicationName: `${SITE_NAME} Portfolio`,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: AUTHOR_FULL_NAME,
  publisher: SITE_NAME,
  keywords: [
    "Sajit Thakur",
    "Sajit Thakur Portfolio",
    "Sajit Portfolio",
    "Sajit Developer",
    "Sajit AI ML Developer",
    "Sajit Thakur GitHub",
    "Thakur Sajit Sanjay",
    "Computer Science Engineering Student",
    "AI/ML Projects",
    "Software Development Projects",
    "Web Development",
  ],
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${SITE_NAME} Portfolio`,
    title: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
    description:
      "Computer Science Engineering Student and AI/ML & Software Development Enthusiast building BriefReady, SkillMate, and PaisaPlot.",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1024,
        height: 576,
        alt: "Sajit Thakur — Computer Science Engineering Student & AI/ML Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
    description:
      "Computer Science Engineering Student and AI/ML & Software Development Enthusiast building AI systems and modern web apps.",
    images: ["/images/hero-portrait.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-[#455CE9] selection:text-white">
        <SmoothScroll>
          <TransitionProvider>
            <Preloader />
            <FloatingNav />
            {children}
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
