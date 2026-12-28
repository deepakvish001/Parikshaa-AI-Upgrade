import type { ReactNode } from "react";
import { LetterDesk } from "@/components/letter-desk";
import { LetterList } from "@/components/letter-list";
import { getLetters } from "@/lib/letters";

export const metadata = { title: "Letters to the editor | Nadipur Today" };

export default async function LettersLayout({ children }: { children: ReactNode }) {
  const lines = (await getLetters()).map(({ id, title, writer }) => ({ id, title, writer }));
  return (
    <main>
      <h1>Letters to the editor</h1>
      <LetterDesk list={<LetterList letters={lines} />}>{children}</LetterDesk>
    </main>
  );
}
