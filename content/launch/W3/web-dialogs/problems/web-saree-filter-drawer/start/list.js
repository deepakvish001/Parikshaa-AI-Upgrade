const SAREES = [
  { name: "Kanchi Temple", fabric: "Silk", price: 8900, cloth: "#a3163f", border: "#e8b23a", look: "dots" },
  { name: "Chettinad Check", fabric: "Cotton", price: 1450, cloth: "#d9772b", border: "#5a1f2e", look: "check" },
  { name: "Banarasi Rose", fabric: "Silk", price: 12500, cloth: "#c94f7c", border: "#f0cf7a", look: "dots" },
  { name: "Sea Salt", fabric: "Linen", price: 2600, cloth: "#8fb8b5", border: "#24555a", look: "stripe" },
  { name: "Kalamkari Vine", fabric: "Cotton", price: 1900, cloth: "#e4cf9f", border: "#7c3b1d", look: "stripe" },
  { name: "Mysore Plain", fabric: "Silk", price: 5400, cloth: "#0f6b4f", border: "#e2a12b", look: "plain" },
  { name: "Jamdani Dot", fabric: "Cotton", price: 3200, cloth: "#33467c", border: "#dfe4f5", look: "dots" },
];

/** Shows the sarees of these fabrics, for example showSarees(["Silk"]), and counts them. An empty array shows them all. */
function showSarees(fabrics) {
  const shown = SAREES.filter((saree) => fabrics.length === 0 || fabrics.includes(saree.fabric));
  document.querySelector("#sarees").replaceChildren(...shown.map(card));
  document.querySelector("#count").textContent = `${shown.length} ${shown.length === 1 ? "saree" : "sarees"}`;
}

function card(saree) {
  const item = document.createElement("li");
  const cloth = document.createElement("div");
  cloth.className = `cloth ${saree.look}`;
  cloth.style.setProperty("--cloth", saree.cloth);
  cloth.style.setProperty("--border", saree.border);
  const name = document.createElement("strong");
  name.textContent = saree.name;
  const about = document.createElement("span");
  about.className = "about";
  about.textContent = `${saree.fabric}, ₹${saree.price.toLocaleString("en-IN")}`;
  item.append(cloth, name, about);
  return item;
}

showSarees([]);
