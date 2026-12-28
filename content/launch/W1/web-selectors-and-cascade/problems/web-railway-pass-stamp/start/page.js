// "Renew pass" makes an expired pass valid. "Show old passes" adds two more.
const list = document.querySelector("#passes");

function make(number, name, route, isFirst, till) {
  const item = list.querySelector("li").cloneNode(true);
  item.querySelector("h2").textContent = name;
  const tag = item.querySelector(".tag");
  tag.className = isFirst ? "tag first" : "tag";
  tag.textContent = isFirst ? "First class" : "Second class";
  item.querySelector(".route").textContent = route;
  item.querySelector(".till").textContent = `Pass ${number}, valid till ${till}`;
  const stamp = item.querySelector(".stamp");
  stamp.className = "stamp expired";
  stamp.textContent = "Expired";
  return item;
}

list.addEventListener("click", (event) => {
  if (!event.target.matches(".renew")) return;
  const pass = event.target.closest(".pass");
  const stamp = pass.querySelector(".stamp");
  stamp.classList.remove("expired");
  stamp.textContent = "Valid";
  pass.querySelector(".till strong").textContent = "31 Jan";
  event.target.remove();
});

document.querySelector("#old").addEventListener("click", (event) => {
  list.append(
    make(3920, "Farida Khan", "Kalyan to Thane", false, "14 Oct"),
    make(3987, "Anjali Nair", "Borivali to Bandra", true, "22 Sep"),
  );
  event.target.remove();
});
