import type { ReactNode } from "react";
import Link from "next/link";
import { CompareProvider, CompareTray } from "@/components/compare-tray";
import "./globals.css";

export const metadata = { title: "Nagpur Handloom Fair" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <nav className="site-nav" aria-label="Site">
            <Link href="/">Cloths</Link>
            <Link href="/metres">Metres</Link>
          </nav>
        </header>
        <CompareProvider>
          {children}
          <CompareTray />
        </CompareProvider>
      </body>
    </html>
  );
}
