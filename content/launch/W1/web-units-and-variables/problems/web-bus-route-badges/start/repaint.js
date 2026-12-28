// The depot tries another paint for route 7. Nothing to change here.
const button = document.querySelector(".repaint");

button.addEventListener("click", () => {
  const on = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(on));
  for (const part of document.querySelectorAll(".route-7")) {
    if (on) part.style.setProperty("--route", "#8a1c6b");
    else part.style.removeProperty("--route");
  }
});
