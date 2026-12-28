// A small model of a screen reader, so that you can see what is heard. A real page does not have this file.
// It knows only the live regions that are in the page, and not hidden, when the page opens.
// It says a region's text when that text changes. The same text once more is not said.
{
  const heard = document.querySelector("#heard");
  const regions = [...document.querySelectorAll("[role=status], [role=alert], output, [aria-live]")];
  const wordsOf = (region) => region.textContent.replace(/\s+/g, " ").trim();
  const interrupts = (region) => (region.getAttribute("aria-live") ?? (region.matches("[role=alert]") ? "assertive" : "polite")) === "assertive";

  for (const region of regions.filter((one) => one.checkVisibility())) {
    let last = wordsOf(region);
    new MutationObserver(() => {
      const words = wordsOf(region);
      if (words === last) return;
      last = words;
      if (words === "") return;
      const how = document.createElement("b");
      how.textContent = interrupts(region) ? "Interrupts:" : "Polite:";
      const line = document.createElement("li");
      line.className = interrupts(region) ? "interrupts" : "polite";
      line.append(how, ` ${words}`);
      heard.append(line);
    }).observe(region, { childList: true, characterData: true, subtree: true });
  }
}
