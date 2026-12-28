// Ready and fixed: a Publish button makes its tab an ordinary one.
for (const button of document.querySelectorAll("aside button")) {
  button.addEventListener("click", () => {
    const tab = document.getElementById(button.dataset.tab);
    tab.setAttribute("aria-disabled", "false");
    document.querySelector("#hint").textContent = `${tab.textContent} is out now`;
    button.disabled = true;
  });
}
