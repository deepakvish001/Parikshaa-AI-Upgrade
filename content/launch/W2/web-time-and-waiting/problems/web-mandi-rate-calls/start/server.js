// The market's server, pretended. Read only.
const RATES = [
  ["Onion", 1850], ["Spring onion", 2400], ["Tomato", 1320], ["Potato", 1540], ["Sweet potato", 2100],
  ["Brinjal", 1760], ["Bhindi", 3200], ["Cabbage", 980], ["Cauliflower", 1650], ["Green chilli", 4100],
];

function fillRates(rows) {
  document.querySelector("#rates").replaceChildren(...rows.map((cells) => {
    const row = document.createElement("tr");
    for (const text of cells) {
      const cell = document.createElement("td");
      cell.textContent = text;
      if (cells.length === 1) cell.colSpan = 2;
      row.append(cell);
    }
    return row;
  }));
}

// Asks for the rates of one text: writes the call on the slip and fills the table.
function askRates(text) {
  const line = document.createElement("li");
  line.textContent = `Asked for: ${text}`;
  document.querySelector("#calls").append(line);

  const found = RATES.filter(([name]) => name.toLowerCase().includes(text.toLowerCase()));
  fillRates(found.length > 0 ? found.map(([name, rate]) => [name, `₹${rate}`]) : [["No such vegetable today"]]);
}

// Empties the table. This is not a call.
function clearRates() {
  fillRates([["Type a vegetable to see its rate"]]);
}

clearRates();
