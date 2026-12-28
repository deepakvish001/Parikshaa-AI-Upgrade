// The kitchen's list. It shows what the meal form sends, and which button sent it.
const show = (id, text) => { document.querySelector(id).textContent = text || "not given"; };

document.querySelector("#meals").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  const sent = new FormData(event.target);
  const isDraft = event.submitter?.value === "draft";
  show("#kitchen-status", isDraft ? "Draft saved" : "Count received");
  for (const name of ["family", "veg", "jain", "phone"]) show(`#kitchen-${name}`, sent.get(name));
});

document.querySelector("#wishes").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#wall").textContent = new FormData(event.target).get("wish");
});
