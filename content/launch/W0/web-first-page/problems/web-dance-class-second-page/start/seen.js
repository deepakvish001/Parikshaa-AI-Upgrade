// Draws how the page looks on a browser's tab and in a list of search results, from the lines in the head.
const icon = document.querySelector('link[rel~="icon"]');
const about = document.querySelector('meta[name="description"]');

const add = (box, tag, name, text) => {
  const made = document.createElement(tag);
  made.className = name;
  made.textContent = text;
  box.append(made);
  return made;
};

const seen = document.createElement("div");
seen.className = "seen";
add(seen, "p", "label", "On the tab");
const tab = add(seen, "p", "tab", document.title);
if (icon) {
  const picture = document.createElement("img");
  picture.alt = "";
  picture.src = icon.href;
  picture.addEventListener("error", () => picture.remove());
  tab.prepend(picture);
}
add(seen, "p", "label", "In search results");
const result = add(seen, "div", "result", "");
add(result, "p", "result-title", document.title);
add(result, "p", about ? "result-text" : "result-text nothing", about ? about.content : "No description yet.");
document.body.append(seen);
