const button = document.querySelector("button");
button.addEventListener("click", () => {
  document.querySelector(".story[hidden]").hidden = false;
  button.hidden = true;
});
