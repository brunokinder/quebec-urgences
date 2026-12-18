import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { PwaSupport } from "@/components/PwaSupport";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#161b22" },
  ],
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://quebec-urgences.vercel.app";
const SHARE_DESCRIPTION =
  "Taux d'occupation des ~200 urgences du Québec, mis à jour chaque heure, avec tendances et heures habituellement plus calmes. Données ouvertes du MSSS, code open source.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Urgences Québec",
    template: "%s · Urgences Québec",
  },
  description: SHARE_DESCRIPTION,
  applicationName: "Urgences Québec",
  appleWebApp: {
    capable: true,
    title: "Urgences QC",
    statusBarStyle: "default",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    title: "Urgences Québec",
    description: SHARE_DESCRIPTION,
    siteName: "Urgences Québec",
    locale: "fr_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urgences Québec",
    description: SHARE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-page text-fg antialiased">
        <header className="bg-card border-b border-line px-4 py-2.5">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 shrink-0 rounded-lg bg-accent/12 flex items-center justify-center">
                <svg className="w-4 h-4 text-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="2,12 6,12 7.5,6 10,18 13,9 15,13 16.5,12 22,12" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base font-bold leading-tight tracking-tight">Urgences Québec</span>
                <span className="hidden sm:block text-xs text-muted">Achalandage des urgences, données ouvertes du MSSS</span>
              </span>
            </Link>
            <Link
              href="/a-propos"
              className="shrink-0 inline-flex items-center min-h-11 px-2 text-sm text-muted hover:text-fg transition-colors"
            >
              À propos
            </Link>
          </div>
        </header>

        <PwaSupport />

        <div role="note" className="bg-crit-fill/8 border-b border-crit-fill/25 px-4 py-2">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="flex items-center gap-2">
              <span className="font-semibold text-crit">Urgence vitale</span>
              <a
                href="tel:911"
                className="inline-flex items-center min-h-9 rounded-full bg-crit-fill px-3 font-bold text-white hover:opacity-90"
              >
                911
              </a>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-muted">Info-Santé</span>
              <a
                href="tel:811"
                className="inline-flex items-center min-h-9 rounded-full border border-field px-3 font-bold hover:bg-card"
              >
                811
              </a>
            </span>
            <span className="basis-full md:basis-auto text-xs text-muted">
              Ne retardez jamais une visite à cause de ces chiffres.
            </span>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 pt-5 pb-8">{children}</main>

        <footer className="border-t border-line px-4 py-6 text-center text-xs leading-relaxed text-muted">
          Données : MSSS / Console provinciale des urgences, licence CC-BY 4.0
          <span aria-hidden="true"> · </span>
          <Link href="/a-propos" className="underline hover:text-fg">
            À propos
          </Link>
          <span aria-hidden="true"> · </span>
          <a
            href="https://github.com/brunokinder/quebec-urgences"
            className="underline hover:text-fg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code source
          </a>
        </footer>
      </body>
    </html>
  );
}
