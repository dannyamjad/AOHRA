import type { Metadata, Viewport } from "next";
import { PWARegister } from "@/components/app/PWARegister";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aohra.vercel.app"),
  title: {
    default: "Money Companion Beta",
    template: "%s | Money Companion"
  },
  description: "Get paid. Know your money. Grow. A premium fintech beta for independent earners in Pakistan.",
  manifest: "/manifest.webmanifest",
  applicationName: "Money Companion",
  keywords: ["fintech", "Pakistan", "payments", "independent earners", "PWA"],
  authors: [{ name: "Money Companion" }],
  openGraph: {
    title: "Money Companion Beta",
    description: "Get paid. Know your money. Grow.",
    url: "/",
    siteName: "Money Companion",
    type: "website",
    images: [
      {
        url: "/icon.svg",
        width: 512,
        height: 512,
        alt: "Money Companion crescent and star app icon"
      }
    ]
  },
  twitter: {
    card: "summary",
    title: "Money Companion Beta",
    description: "Get paid. Know your money. Grow.",
    images: ["/icon.svg"]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Money Companion"
  },
  formatDetection: {
    telephone: false
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" }
    ],
    apple: "/apple-touch-icon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#003C2F"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PWARegister />
        {children}
      </body>
    </html>
  );
}
