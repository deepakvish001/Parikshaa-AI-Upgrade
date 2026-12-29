// A learner's page (packages/api/src/public-profile.ts), which is whole without this: the newest days of the year in sight on a
// narrow screen, and a button that copies the page's address.
for (const box of document.querySelectorAll("[data-end]")) box.scrollLeft = box.scrollWidth;
for (const button of document.querySelectorAll("[data-copy]")) {
  const said = button.querySelector("[aria-live]");
  const words = said.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      said.textContent = "Copied";
    } catch {
      // Not allowed to: the address stands beside the button, chosen for the reader to copy.
      const field = document.getElementById(button.dataset.field);
      field.focus();
      field.select();
      said.textContent = "Press copy on your keyboard";
    }
    setTimeout(() => (said.textContent = words), 2500);
  });
}
