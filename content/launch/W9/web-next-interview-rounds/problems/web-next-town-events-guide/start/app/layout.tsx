import type { ReactNode } from "react";
import Link from "next/link";
import { WardNav } from "@/components/ward-nav";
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
            <WardNav />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
