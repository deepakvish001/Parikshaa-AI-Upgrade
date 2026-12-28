// Newsroom file, and a heavy one: our typesetter. If it ever runs in a browser, it marks the page.
if (typeof document !== "undefined") document.documentElement.dataset.newsroom = "open";

/** An empty line begins a new paragraph, and *these words* are strong. */
export function setText(text: string) {
  return text.split("\n\n").map((paragraph, i) => (
    <p key={i}>{paragraph.split("*").map((part, j) => (j % 2 === 1 ? <strong key={j}>{part}</strong> : part))}</p>
  ));
}
