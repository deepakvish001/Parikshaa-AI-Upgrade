const search = document.querySelector("#search");
const message = document.querySelector("#message");
const blocks = document.querySelector("#blocks");

function element(tag, text) {
  const made = document.createElement(tag);
  made.textContent = text;
  return made;
}

function weightText(kg) {
  return `${kg.toFixed(1)} kg`;
}

function sectionOf(block, parcels) {
  const all = PARCELS.filter((parcel) => parcel.block === block);
  let weight = 0;
  for (const parcel of all) weight += parcel.kg;

  const list = document.createElement("ul");
  for (const parcel of parcels) {
    list.append(element("li", `${parcel.student} ${weightText(parcel.kg)}`));
  }

  const number = all.length === 1 ? "1 parcel" : `${all.length} parcels`;
  const section = document.createElement("section");
  section.append(element("h2", `${block}, ${number}`), element("p", weightText(weight)), list);
  return section;
}

function render() {
  const words = search.value.trim();
  const found = PARCELS.filter((parcel) => parcel.student.toLowerCase().includes(words.toLowerCase()));
  const names = [...new Set(found.map((parcel) => parcel.block))].sort();

  blocks.replaceChildren(...names.map((name) => sectionOf(name, found.filter((parcel) => parcel.block === name))));
  message.textContent = found.length === 0 ? `No parcel for "${words}"` : "";
}

search.addEventListener("input", render);
render();
