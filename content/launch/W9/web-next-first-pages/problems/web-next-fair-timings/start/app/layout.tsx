import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Nagpur Handloom Fair" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <nav className="site-nav" aria-label="Site">
            <Link href="/">Home</Link>
            <Link href="/timings">Timings</Link>
            <Link href="/halls/silk">Silk hall</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
