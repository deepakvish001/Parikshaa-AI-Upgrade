// "Show Karnal too" adds a second table. "Add a raid" adds one raid and goes to the end of its list.
const karnal = [
  ["5", "Deepak Malik", 18, 9, 5, 8, 2, 1, 0, 40, 10],
  ["8", "Naveen Rana", 16, 7, 5, 6, 2, 0, 1, 38, 9],
  ["3", "Mohit Sangwan", 8, 3, 4, 2, 2, 0, 3, 34, 7],
  ["10", "Sandeep Dahiya", 1, 0, 1, 0, 0, 0, 5, 40, 5],
];
const more = [["36:50", "Naveen Rana", "Empty"], ["37:20", "Imran Mulla", "1 touch"], ["37:45", "Deepak Malik", "Tackled"], ["38:10", "Sagar Jadhav", "2 touches"], ["38:35", "Naveen Rana", "1 bonus"], ["39:00", "Imran Mulla", "Empty"], ["39:25", "Deepak Malik", "1 touch"], ["39:50", "Sagar Jadhav", "1 bonus"]];

document.querySelector("#show-karnal").addEventListener("click", (event) => {
  const box = document.querySelector(".table-box").cloneNode(true);
  box.setAttribute("aria-label", "Karnal points");
  box.querySelector("caption").textContent = "Karnal";
  const rows = [...box.querySelectorAll("tbody tr")];
  rows.forEach((row, i) => {
    if (karnal[i] === undefined) row.remove();
    else [...row.children].forEach((cell, j) => { cell.textContent = karnal[i][j]; });
  });
  document.querySelector("#tables").append(box);
  event.currentTarget.disabled = true;
});

let added = 0;
document.querySelector("#add-raid").addEventListener("click", () => {
  const list = document.querySelector("#late");
  const [time, player, result] = more[added++ % more.length];
  const item = document.createElement("li");
  for (const [tag, text] of [["time", time], ["b", player], ["span", result]]) {
    const part = document.createElement(tag);
    part.textContent = text;
    item.append(part);
  }
  list.append(item);
  list.scrollTop = list.scrollHeight;
});
