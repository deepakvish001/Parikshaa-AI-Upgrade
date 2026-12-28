// Watches the page and writes three numbers under it. It never makes React draw.
let letters = "";
let listFor = "";
let letterCame = false;
let listCame = false;
let count = { waited: 0, unmarked: 0, drawn: 0 };

const plain = (text: string) => text.trim().toLowerCase();

function show() {
  for (const [id, value] of Object.entries(count)) document.getElementById(id)!.textContent = String(value);
}

/** Runs once the page has changed, before anyone sees it. */
function look() {
  const marked = document.getElementById("results")?.getAttribute("aria-busy") === "true";
  if (letterCame && listCame) count.waited += 1;
  if (plain(letters) !== plain(listFor) && !marked) count.unmarked += 1;
  letterCame = listCame = false;
  show();
}

function lookSoon() {
  if (!letterCame && !listCame) queueMicrotask(look);
}

/** The field shows this text now. */
export function letterShown(text: string) {
  if (text === letters) return;
  lookSoon();
  letters = text;
  letterCame = true;
}

/** The list was drawn, for this text. */
export function listDrawn(text: string) {
  lookSoon();
  listFor = text;
  listCame = true;
  count.drawn += 1;
}

document.getElementById("from-here")!.addEventListener("click", () => {
  count = { waited: 0, unmarked: 0, drawn: 0 };
  show();
});
