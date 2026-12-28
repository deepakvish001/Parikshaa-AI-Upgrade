// The screen at the parcel desk. It shows what the form sends, as it was typed.
document.querySelector("#pickup").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  const sent = new FormData(event.target);
  document.querySelector("#desk-code").textContent = sent.get("code");
  document.querySelector("#desk-who").textContent = `${sent.get("student")}, ${sent.get("mobile")}`;
});
