import type { ReactNode } from "react";
import Link from "next/link";
import { boardOfTheDay } from "@/lib/post";
import "./globals.css";

export const metadata = { title: "Pagdandi Trekking Club" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const line = await boardOfTheDay();
  return (
    <html lang="en">
      <body>
        <header className="club">
          <Link href="/">Pagdandi Trekking Club</Link>
          <Link href="/weather" prefetch={false}>Weather</Link>
          <span>{line}</span>
        </header>
        {children}
      </body>
    </html>
  );
}
