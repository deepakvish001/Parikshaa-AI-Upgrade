import { LetterList } from "@/components/letter-list";
import { getLetters } from "@/lib/letters";

export default async function LettersPage() {
  return <LetterList letters={await getLetters()} />;
}
