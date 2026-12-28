// The trust's office. It answers a status question in its own words, and lists what an application holds.
const papers = { "SV-2041": "With the committee", "SV-2077": "Income certificate is missing" };

document.querySelector("#lookup").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  const number = new FormData(event.target).get("number").trim();
  document.querySelector("#answer").textContent =
    number === "" ? "Type the number from your SMS, for example SV-2041." : `${number}: ${papers[number] ?? "We do not know this number"}.`;
});

document.querySelector("#apply").addEventListener("submit", (event) => {
  event.preventDefault();
  const lines = [...new FormData(event.target)].map(([name, value]) => {
    const line = document.createElement("li");
    line.textContent = `${name}: ${value}`;
    return line;
  });
  document.querySelector("#desk").replaceChildren(...lines);
  document.querySelector("#desk-note").textContent = "Application received";
});
