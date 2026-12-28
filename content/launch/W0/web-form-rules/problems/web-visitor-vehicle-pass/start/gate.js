// The printer at the gate. It prints what the form sends.
document.querySelector("#visit").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  const sent = new FormData(event.target);
  document.querySelector("#pass-name").textContent = sent.get("visitor");
  document.querySelector("#pass-desk").textContent = sent.get("desk");
  document.querySelector("#pass-vehicle").textContent = sent.get("vehicle") || "On foot";
});
