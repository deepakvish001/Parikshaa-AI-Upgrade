import { families } from "./members";
import { packText } from "./pack";

const family = document.querySelector<HTMLSelectElement>("#family")!;
const list = document.querySelector<HTMLUListElement>("#members")!;

function show(): void {
  const cards = (families[family.value] ?? []).map((member) => {
    const card = document.createElement("li");
    const name = document.createElement("h2");
    const pack = document.createElement("p");
    name.textContent = member.name;
    pack.textContent = packText(member);
    card.append(name, pack);
    return card;
  });
  list.replaceChildren(...cards);
}

family.addEventListener("change", show);
show();
