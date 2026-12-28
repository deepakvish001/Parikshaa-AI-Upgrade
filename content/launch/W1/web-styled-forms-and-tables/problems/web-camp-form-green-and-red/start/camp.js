// Given: this runs only when every field is right.
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(event.target).get("name");
  document.querySelector("#answer").textContent = `Thank you, ${name}. We will call you.`;
});
