const button = document.querySelector("button");
button.addEventListener("click", () => {
  document.querySelector(".airport").hidden = false;
  button.hidden = true;
});
