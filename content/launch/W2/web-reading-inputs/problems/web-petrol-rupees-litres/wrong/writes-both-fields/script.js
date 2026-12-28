const rate = document.querySelector("#rate");
const rupees = document.querySelector("#rupees");
const litres = document.querySelector("#litres");

let typed = rupees; // the field someone typed in last

function update() {
  const other = typed === rupees ? litres : rupees;
  const amount = Number(typed.value);
  const perLitre = Number(rate.value);

  if (!(amount > 0)) {
    other.value = "";
    return;
  }

  const result = typed === rupees ? amount / perLitre : amount * perLitre;
  typed.value = amount.toFixed(2);
  other.value = result.toFixed(2);
}

for (const field of [rupees, litres]) {
  field.addEventListener("input", () => {
    typed = field;
    update();
  });
}
rate.addEventListener("change", update);
