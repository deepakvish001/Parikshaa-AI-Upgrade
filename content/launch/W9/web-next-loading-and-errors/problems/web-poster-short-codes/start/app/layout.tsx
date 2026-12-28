import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Pagdandi Trekking Club" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="club">
          <Link href="/">Pagdandi Trekking Club</Link>
          <Link href="/treks">Treks</Link>
        </header>
        {children}
      </body>
    </html>
  );
}
