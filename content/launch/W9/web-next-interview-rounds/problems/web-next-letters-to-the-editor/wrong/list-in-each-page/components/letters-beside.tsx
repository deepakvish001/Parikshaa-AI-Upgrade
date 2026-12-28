import type { ReactNode } from "react";
import { LetterDesk } from "@/components/letter-desk";
import { LetterList } from "@/components/letter-list";
import { getLetters } from "@/lib/letters";

export async function LettersBeside({ children }: { children: ReactNode }) {
  const lines = (await getLetters()).map(({ id, title, writer }) => ({ id, title, writer }));
  return <LetterDesk list={<LetterList letters={lines} />}>{children}</LetterDesk>;
}
