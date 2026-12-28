// For trying out only: no real site has this. A real visitor sets the wish in the phone's or the laptop's own settings.
// Every @media rule that asks about prefers-reduced-motion is told what the two radio buttons say.
const wish = /\(\s*prefers-reduced-motion\s*(?::\s*(reduce|no-preference)\s*)?\)/gi;
const asked = new Map();

const collect = (rules) => {
  for (const rule of rules) {
    if (rule.media && !asked.has(rule) && rule.media.mediaText.search(wish) >= 0) asked.set(rule, rule.media.mediaText);
    if (rule.cssRules) collect(rule.cssRules);
  }
};

const pretend = () => {
  const less = document.querySelector('[name="motion"][value="less"]').checked;
  for (const sheet of document.styleSheets) collect(sheet.cssRules);
  for (const [rule, text] of asked) {
    rule.media.mediaText = text.replace(wish, (_, value) => ((value?.toLowerCase() !== "no-preference") === less ? "(min-width: 0px)" : "(max-width: 0px)"));
  }
};

const real = matchMedia("(prefers-reduced-motion: reduce)").matches ? "less" : "any";
document.querySelector(`[name="motion"][value="${real}"]`).checked = true;
for (const radio of document.querySelectorAll('[name="motion"]')) radio.addEventListener("change", pretend);
