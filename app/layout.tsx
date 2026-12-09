import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Caveat, Pacifico, Press_Start_2P, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/profile";

const display = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const sans = Nunito({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
// Accent faces: small, decorative, never needed for first paint.
const hand = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-hand", display: "swap", preload: false });
const sign = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-sign", display: "swap", preload: false });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel", display: "swap", preload: false });

/** Runs before paint: saved mode, else the device's dark setting, else day. */
const modeScript = `try{var m=localStorage.getItem("mode");if(m!=="day"&&m!=="night"&&m!=="play")m=matchMedia("(prefers-color-scheme: dark)").matches?"night":"day";document.documentElement.dataset.mode=m}catch(e){}`;

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.tagline}`,
  description: profile.intro,
  metadataBase: new URL("https://devesh-valluru.vercel.app"),
  openGraph: {
    title: `${profile.name} - ${profile.tagline}`,
    description: profile.intro,
    type: "website",
    url: "/",
    siteName: profile.name,
    images: [
      {
        url: "/devesh.jpg",
        width: 1200,
        height: 900,
        alt: `${profile.name} — portrait`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description: profile.tagline,
    images: ["/devesh.jpg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF3E6" },
    { media: "(prefers-color-scheme: dark)", color: "#121A33" }
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-mode="day"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable} ${sign.variable} ${pixel.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
