import type { Metadata } from "next";
import Script from "next/script";
import { Raleway } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { SiteShell } from "./components/site-shell";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DalaMakers - Makerspace i Brumunddal",
  description:
    "DalaMakers er et kreativt makerspace og verksted i Brumunddal for alle.",
  icons: {
    icon: {
      url: "/images/icon.webp",
      type: "image/webp",
    },
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="nb" className={raleway.variable}>
      <body>
        <Script
          src="https://kit.fontawesome.com/130707beed.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
