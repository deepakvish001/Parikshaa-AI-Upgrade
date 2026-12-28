// The server sends a page in one piece or in several. This script stands at the end of the first one,
// and notes the text that <main> had at that moment: <html data-first-piece="…">.
const note = `document.documentElement.dataset.firstPiece = document.querySelector("main")?.textContent ?? "";`;

export function FirstPiece() {
  return <script dangerouslySetInnerHTML={{ __html: note }} />;
}
