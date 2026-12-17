import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { TransitionProvider } from "@/components/layout/TransitionContext";
import Preloader from "@/components/layout/Preloader";
import FloatingNav from "@/components/layout/FloatingNav";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Thakur Sajit Sanjay — AI Engineer",
  description:
    "AI Engineer building intelligent systems, LLM products, and full-stack web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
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
