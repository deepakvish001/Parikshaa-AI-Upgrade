import type { ReactNode } from "react";
import Link from "next/link";
import { FirstPiece } from "@/components/first-piece";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="masthead">
          <div>
            <Link className="name" href="/">
              Nadipur Today
            </Link>
            <nav aria-label="Main">
              <Link href="/">Front page</Link>
              <Link href="/desk">News desk</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          Try the site as <a href="/as/meera">Meera</a>, <a href="/as/irfan">Irfan</a>, <a href="/as/lata">Lata</a> or <a href="/as/nobody">signed out</a>
        </footer>
        <FirstPiece />
      </body>
    </html>
  );
}
