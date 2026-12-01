import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "@/styles/tokens.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LanguageProvider } from "@/context/LanguageContext";

const plusJakarta = {
  variable: "--font-plus-jakarta",
};

const jetbrainsMono = {
  variable: "--font-jetbrains-mono",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://skillforgetechnology.app"),
  title: {
    default: "SkillForge Technologies | IT Services & Digital Product Engineering",
    template: "%s | SkillForge Technologies",
  },
  icons: {
    icon: [
      { url: "/logo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/logo/favicon.png", type: "image/png" },
    ],
    apple: [{ url: "/logo/apple-touch-icon.png", sizes: "180x180" }],
  },
  description:
    "SkillForge Technologies designs, develops and delivers intelligent software, AI & data solutions, embedded systems, automation & IoT, and digital products.",
  keywords: [
    "SkillForge Technologies",
    "Software Development",
    "AI & Data Solutions",
    "Embedded Systems",
    "Automation & IoT",
    "Digital Product Engineering",
    "Active Pulse",
    "ExpenseMate",
    "Mavio",
  ],
  openGraph: {
    title: "SkillForge Technologies | Connecting Ideas. Engineering Solutions.",
    description:
      "We design and develop intelligent software, connected systems and digital products that turn complex challenges into practical solutions.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#F7F8F5] text-[#26343B] antialiased selection:bg-[#218C83]/25">
        <SmoothScrollProvider>
          <LanguageProvider>
            <Navbar />
            <main className="relative">{children}</main>
            <Footer />
          </LanguageProvider>
        </SmoothScrollProvider>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yuc9cskwxl");`}
        </Script>
      </body>
    </html>
  );
}
