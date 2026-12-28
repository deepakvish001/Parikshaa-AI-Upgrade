import Link from "next/link";
import type { ReactNode } from "react";
import { helpline } from "@/lib/book";
import "./globals.css";

export const metadata = { title: "Raktdaan Camp" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bar">{`Raktdaan Camp, helpline ${helpline()}`}</header>
        {children}
        <footer>
          <nav>
            <Link href="/">Camps</Link>
            <Link href="/rules">Before you come</Link>
            <Link href="/desk">The desk</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
