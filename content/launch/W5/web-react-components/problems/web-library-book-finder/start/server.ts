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

/** What is still on its way. The button "Slow answers now" brings it at once. */
const onTheWay = new Set<() => void>();

function wait(ms: number): Promise<void> {
  return new Promise((arrive) => {
    const bring = () => {
      onTheWay.delete(bring);
      arrive();
    };
    onTheWay.add(bring);
    setTimeout(bring, ms);
  });
}

const now = document.querySelector<HTMLButtonElement>("#now")!;
now.addEventListener("mousedown", (event) => event.preventDefault()); // the focus stays where it is
now.addEventListener("click", () => {
  for (const bring of [...onTheWay].reverse()) bring(); // the oldest comes last
});

/**
 * The books whose title or writer holds the text.
 * A text of one letter takes 2 seconds, a longer one at most a quarter of a second.
 * The text "atlas" always fails, after 2 seconds.
 */
export async function findBooks(text: string): Promise<readonly Book[]> {
  const words = text.trim().toLowerCase();
  if (words === "atlas") {
    await wait(2000);
    throw new Error("The catalogue did not answer");
  }
  await wait(words.length === 1 ? 2000 : Math.max(50, 350 - 50 * words.length));
  return books.filter((book) => `${book.title} ${book.writer}`.toLowerCase().includes(words));
}
