import { wings } from "./notices";
import { text } from "./text";
import { urgency } from "./urgency";

const wing = document.querySelector<HTMLSelectElement>("#wing")!;
const list = document.querySelector<HTMLOListElement>("#notices")!;

function show(): void {
  const notices = [...(wings[wing.value] ?? [])];
  notices.sort((a, b) => urgency(a) - urgency(b));
  list.replaceChildren(
    ...notices.map((notice) => {
      const row = document.createElement("li");
      row.className = notice.kind;
      row.textContent = text(notice);
      return row;
    }),
  );
}

wing.addEventListener("change", show);
show();
