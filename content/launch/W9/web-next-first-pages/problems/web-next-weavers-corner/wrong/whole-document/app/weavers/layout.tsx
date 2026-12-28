import type { ReactNode } from "react";
import Link from "next/link";
import QuestionBox from "@/components/question-box";

export default function WeaversLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <nav className="site-nav" aria-label="Site">
            <Link href="/">Home</Link>
            <Link href="/weavers">Meet the weavers</Link>
          </nav>
        </header>
        <nav className="corner-nav" aria-label="Weavers' corner">
          <Link href="/weavers">The weavers</Link>
          <Link href="/weavers/dyes">Dyes</Link>
          <Link href="/weavers/looms">Looms</Link>
        </nav>
        <QuestionBox />
        {children}
      </body>
    </html>
  );
}
