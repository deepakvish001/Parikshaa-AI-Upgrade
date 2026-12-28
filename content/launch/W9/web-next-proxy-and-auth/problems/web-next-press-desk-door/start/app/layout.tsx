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
              <Link href="/">Front page</Link>
              <Link href="/desk">Press desk</Link>
              <Link href="/session-check">Session check</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
