import type { ReactNode } from "react";
import Link from "next/link";
import { UsableMark } from "@/components/usable-mark";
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
              <Link href="/tekdi">Tekdi</Link>
              <Link href="/notices">Notices</Link>
            </nav>
          </div>
        </header>
        {children}
        <UsableMark />
      </body>
    </html>
  );
}
