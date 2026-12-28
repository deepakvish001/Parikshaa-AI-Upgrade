import type { Stall } from "./stalls";

function make(tag: string, props: any): HTMLElement {
  return Object.assign(document.createElement(tag), props);
}

function seatText(left: number): string {
  if (left === 0) return "Full";
  return left === 1 ? "1 seat left" : `${left} seats left`;
}

export function tile(stall: Stall, book: () => void): HTMLElement {
  const item = make("li", { className: "tile" });
  item.append(
    make("img", { src: stall.picture, alt: stall.pictureText }),
    make("a", { href: stall.place, textContent: stall.name }),
    make("p", { textContent: seatText(stall.left) }),
    make("button", { type: "button", textContent: "Book a seat", disabled: stall.left === 0, onclick: book }),
  );
  return item;
}
