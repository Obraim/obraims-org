import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://obraims.vercel.app";
const appName = "Obraims Lending Platform";
const appDescription =
  "AI-powered loan origination platform. Apply for loans, upload documents, and get AI-generated credit memos reviewed by your lender — all in one secure workflow.";

export const viewport: Viewport = {
  themeColor: "#071716",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: `${appName} | AI-Powered Loan Origination`,
    template: `%s | Obraims`
  },
  description: appDescription,
  applicationName: appName,
  keywords: [
    "loan origination",
    "lending platform",
    "AI credit memo",
    "loan application",
    "digital lending",
    "fintech",
    "loan management",
    "credit analysis",
    "obraims"
  ],
  authors: [{ name: "Obraims" }],
  creator: "Obraims",
  publisher: "Obraims",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/obraims-icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/obraims-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/obraims-icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    shortcut: "/favicon.ico"
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: appUrl,
    siteName: appName,
    title: `${appName} | AI-Powered Loan Origination`,
    description: appDescription,
    images: [
      {
        url: "/brand/obraims-og.png",
        width: 1200,
        height: 630,
        alt: "Obraims Lending Platform"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} | AI-Powered Loan Origination`,
    description: appDescription,
    images: ["/brand/obraims-og.png"]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: appName,
    startupImage: ["/apple-touch-icon.png"]
  },
  formatDetection: {
    telephone: false
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // [locale]/layout.tsx renders <html lang={locale}> and <body>
  // This root layout handles global metadata only
  return children as JSX.Element;
}
