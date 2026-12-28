import { line } from "./line";
import { days } from "./parcels";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const list = document.querySelector<HTMLUListElement>("#parcels")!;

function show(): void {
  const rows = (days[day.value] ?? []).map((parcel) => {
    const row = document.createElement("li");
    row.className = parcel.kind;
    row.textContent = line(parcel);
    return row;
  });
  list.replaceChildren(...rows);
}

day.addEventListener("change", show);
show();
