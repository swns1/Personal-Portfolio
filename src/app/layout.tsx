import type { Metadata } from "next";
import { body, display, mono } from "@/fonts/fonts";
import { Providers } from "@/components/preferences/providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { profile } from "@/content/profile";
import { SceneObserver } from "@/components/interactive/scene";
import "./globals.css";
import "./motion.css";
import "./editorial.css";

export const metadata: Metadata = {
  ...(process.env.VERCEL_ENV === "preview" && { robots: { index: false, follow: false } }),
  title: { default: profile.name + " · OJT portfolio", template: "%s · " + profile.name },
  description: "IT student in Batangas seeking a 500-hour OJT across data analytics, AI/ML and software engineering from January 2027.",
};

const motionInit = "try{document.documentElement.dataset.motion=localStorage.getItem('sws-motion')==='reduce'?'reduce':'system'}catch{}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <head><noscript><style>{".palette-trigger,.lab .switches{display:none}"}</style></noscript><script dangerouslySetInnerHTML={{ __html: motionInit }} /></head>
      <body>
        <Providers>
          <a className="skip" href="#main">Skip to content</a>
          <SceneObserver /><SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
