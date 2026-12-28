const form = document.querySelector("form");
const office = document.querySelector("#office");
const townsSeen = document.querySelector("#towns-seen");
const done = document.querySelector("#done");

function show() {
  const lines = [...new FormData(form)].map(([name, value]) => {
    const line = document.createElement("li");
    line.textContent = `${name} = ${value || "(empty)"}`;
    return line;
  });
  office.replaceChildren(...lines);

  const list = form.querySelector("input[list]")?.list;
  const towns = [...(list?.options ?? [])].map((option) => option.value);
  townsSeen.textContent = `Towns it suggests: ${towns.join(", ") || "none"}`;
}

form.addEventListener("input", show);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const town = new FormData(form).get("town");
  done.textContent = town ? `Slip printed for ${town}` : "Slip printed, but no town on it";
});
show();
