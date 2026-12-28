document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "show-night") {
    document.querySelector(".wall").append(document.getElementById("night").content.cloneNode(true));
    button.closest(".more").remove();
    return;
  }
  const read = button.closest(".rules").classList.toggle("read");
  button.setAttribute("aria-pressed", String(read));
});
