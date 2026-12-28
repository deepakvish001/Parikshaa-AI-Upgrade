import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE } from "@/lib/camps";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Raktdaan Camp",
  openGraph: { siteName: "Raktdaan Camp" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bar">Raktdaan Camp</header>
        {children}
      </body>
    </html>
  );
}
