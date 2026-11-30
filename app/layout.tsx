import type { Metadata, Viewport } from "next"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ABOUT_LEAD, SITE_NAME } from "@/lib/site"
import "./globals.css"

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
  description: ABOUT_LEAD,
  openGraph: {
    title: SITE_NAME,
    description: ABOUT_LEAD,
    images: ["/assets/img/site/hero.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#f4f2ec",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
