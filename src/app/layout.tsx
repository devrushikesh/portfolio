import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig, profile } from "@/lib/data";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// Lazy-loaded so the chat widget's framer-motion code lands in its own chunk
// instead of the initial bundle.
const ChatWidget = dynamic(() =>
  import("@/components/chat-widget").then((m) => m.ChatWidget),
);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const isRealUrl = /^https?:\/\//.test(siteConfig.url);

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s — ${profile.name}`,
  },
  description: siteConfig.description,
  ...(isRealUrl
    ? {
        metadataBase: new URL(siteConfig.url),
        openGraph: {
          type: "website" as const,
          locale: "en_US",
          url: siteConfig.url,
          siteName: siteConfig.title,
          title: siteConfig.title,
          description: siteConfig.description,
        },
      }
    : {
        openGraph: {
          type: "website" as const,
          locale: "en_US",
          title: siteConfig.title,
          description: siteConfig.description,
        },
      }),
  applicationName: `${profile.name} — Portfolio`,
  keywords: [
    "software developer",
    "full-stack",
    "DevOps",
    "infrastructure",
    "automation",
    "AI",
    "LLM",
    "mobile",
    "React",
    "Next.js",
  ],
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090d" },
    { media: "(prefers-color-scheme: light)", color: "#f8f8fa" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Sets the theme class before hydration so there's no flash of the wrong
 * theme. Dark is the default. Runs before any Next.js code via
 * `next/script` + `beforeInteractive` (React 19 forbids raw <script> tags).
 */
const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      var prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      var theme = stored === "dark" || stored === "light" ? stored : (prefersLight ? "light" : "dark");
      document.documentElement.classList.toggle("dark", theme === "dark");
    } catch (e) {
      document.documentElement.classList.add("dark");
    }
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <ThemeProvider>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
