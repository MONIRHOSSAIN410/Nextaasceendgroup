import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../index.css";

import { metadataForView, siteUrl } from "./siteMetadata";

export const metadata: Metadata = {
  ...metadataForView({ type: "home" }),
  metadataBase: new URL(siteUrl),
  twitter: { card: "summary_large_image" },
  icons: {
    icon: { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    apple: "/assets/images/aasceend-group-logo.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Inter:ital,wght@0,100..900;1,100..900&display=swap"
        />
      </head>
      <body className="bg-neutral-50 text-neutral-900 antialiased selection:bg-green-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
