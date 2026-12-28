import { openPage } from "./open";

const place = document.querySelector<HTMLElement>("#plan")!;
const said = document.querySelector<HTMLElement>("#said")!;
const text = document.querySelector<HTMLInputElement>("#text")!;

const lastYear = '{"days":"Mon, Wed, Fri","perDay":2,"note":"less oil"}';
const broken = '{"version":2,"days":["Mon","Tue"],"tiff';

function showStorage(): void {
  for (const [id, key] of [["#saved", "tiffin-plan"], ["#set-aside", "tiffin-plan-broken"]] as const) {
    document.querySelector(id)!.textContent = localStorage.getItem(key) ?? "(nothing)";
  }
}

/** What a reload does: an empty page, and the page's own start. */
function open(): void {
  place.replaceChildren();
  said.textContent = "";
  try {
    openPage(place, said);
  } finally {
    showStorage();
  }
}

function openWith(raw: string): void {
  localStorage.setItem("tiffin-plan", raw);
  open();
}

const presses: Record<string, () => void> = {
  again: open,
  "last-year": () => openWith(lastYear),
  broken: () => openWith(broken),
  own: () => openWith(text.value),
  nothing: () => {
    localStorage.clear();
    open();
  },
};

for (const button of document.querySelectorAll<HTMLButtonElement>(".bench button")) {
  button.addEventListener("click", () => presses[button.value]?.());
}
place.addEventListener("input", showStorage);
open();
