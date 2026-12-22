import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "./fonts";
import { HydrationMarker } from "@/components/hydration-marker";
import { SITE_URL } from "@/lib/site";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  // Every canonical and Open Graph URL on the site is resolved against this,
  // so a fact's address is absolute wherever it is quoted.
  metadataBase: new URL(SITE_URL),
  title: { default: 'Steelview', template: '%s — Steelview' },
  description: 'The strongest version of every side of an argument, and the data underneath it.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Steelview',
    title: 'Steelview',
    description:
      'The strongest version of every side of an argument, and the data underneath it.',
    url: '/',
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="sv-masthead">
          <div className="sv-wrap sv-masthead__inner">
            <Link href="/" className="sv-wordmark">
              Steelview<span className="sv-wordmark__stop" aria-hidden="true">.</span>
            </Link>
          </div>
        </div>
        <div className="flex-1">{children}</div>
        <div className="sv-footer">
          <div className="sv-wrap sv-footer__inner">
            <span className="sv-meta">Steelview</span>
          </div>
        </div>
        <HydrationMarker />
        {/* Cookieless analytics (github.com/robennals/analytics): no cookies, no ids kept across visits. */}
        <Script src="https://a.ennals.org/a.js" data-site="steelview" strategy="afterInteractive" />
      </body>
    </html>
  );
}
