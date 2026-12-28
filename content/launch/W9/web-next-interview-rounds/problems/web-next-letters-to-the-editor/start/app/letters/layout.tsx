import type { ReactNode } from "react";

export const metadata = { title: "Letters to the editor | Nadipur Today" };

export default function LettersLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <h1>Letters to the editor</h1>
      {children}
    </main>
  );
}
