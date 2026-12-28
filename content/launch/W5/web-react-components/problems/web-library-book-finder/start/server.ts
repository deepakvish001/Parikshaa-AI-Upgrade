export interface Book {
  readonly id: string;
  readonly title: string;
  readonly writer: string;
}

const books: readonly Book[] = [
  { id: "b1", title: "River Songs", writer: "Asha Menon" },
  { id: "b2", title: "Riverside Cricket", writer: "Imran Sheikh" },
  { id: "b3", title: "The Last Ferry", writer: "Meera Das" },
  { id: "b4", title: "Atlas of Monsoon Clouds", writer: "Tara Bose" },
  { id: "b5", title: "A Kitchen Garden Diary", writer: "Meera Das" },
  { id: "b6", title: "Stories from the Night Train", writer: "Kabir Rao" },
  { id: "b7", title: "Small Shop, Big Ledger", writer: "Nafisa Khan" },
  { id: "b8", title: "How Kites Fly", writer: "Arun Pillai" },
  { id: "b9", title: "The Mango Tree Mystery", writer: "Tara Bose" },
  { id: "b10", title: "Old Forts, New Roads", writer: "Kabir Rao" },
];

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/**
 * The books whose title or writer holds the text.
 * One letter takes 700 ms, two take 250 ms, three 200 ms, and so on down to 50 ms.
 * The text "atlas" always fails, after 300 ms.
 */
export async function findBooks(text: string): Promise<readonly Book[]> {
  const words = text.trim().toLowerCase();
  if (words === "atlas") {
    await wait(300);
    throw new Error("The catalogue did not answer");
  }
  await wait(words.length === 1 ? 700 : Math.max(50, 350 - 50 * words.length));
  return books.filter((book) => `${book.title} ${book.writer}`.toLowerCase().includes(words));
}
