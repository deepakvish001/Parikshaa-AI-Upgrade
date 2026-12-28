import type { ReactNode } from "react";
import Link from "next/link";
import QuestionBox from "@/components/question-box";

export default function WeaversTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="corner-nav" aria-label="Weavers' corner">
        <Link href="/weavers">The weavers</Link>
        <Link href="/weavers/dyes">Dyes</Link>
        <Link href="/weavers/looms">Looms</Link>
      </nav>
      <QuestionBox />
      {children}
    </>
  );
}
