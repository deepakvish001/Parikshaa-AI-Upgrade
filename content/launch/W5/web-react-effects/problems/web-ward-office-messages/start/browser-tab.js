// The preview has no tab of its own, so this copies the title of the page into the picture at the top.
const picture = document.querySelector("#tab-text");
const copy = () => {
  picture.textContent = document.title;
};

new MutationObserver(copy).observe(document.head, { childList: true, characterData: true, subtree: true });
copy();
