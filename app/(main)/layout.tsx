import Script from "next/script";

import "leaflet/dist/leaflet.css";

import { SiteShell } from "./components/site-shell";

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <body>
        <Script
          src="https://kit.fontawesome.com/130707beed.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </>
  );
}
