import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <div>
            <Link className="name" href="/">
              Nadipur Today
            </Link>
            <nav aria-label="Main">
              <Link href="/">Stories</Link>
              <Link href="/events/winter-mela">Winter mela</Link>
              <Link href="/newsletter">Newsletter</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
