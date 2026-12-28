// "Add a day" writes one more row at the end of both sheets.
const litres = [421, 409, 433, 416, 427];
let added = 0;

document.querySelector("#add").addEventListener("click", () => {
  for (const body of document.querySelectorAll(".ledger tbody")) {
    const milk = litres[added % litres.length];
    const row = body.insertRow();
    const cells = [`${body.rows.length} Dec`, `${milk} L`, "4.2%", `₹${(milk * 50).toLocaleString("en-IN")}`];
    for (const text of cells) row.insertCell().textContent = text;
  }
  added += 1;
});
