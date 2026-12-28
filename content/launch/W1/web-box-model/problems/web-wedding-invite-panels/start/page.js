const button = document.querySelector("button");
button.addEventListener("click", () => {
  for (const part of document.querySelectorAll("[hidden]")) part.hidden = false;
  button.hidden = true;
});
