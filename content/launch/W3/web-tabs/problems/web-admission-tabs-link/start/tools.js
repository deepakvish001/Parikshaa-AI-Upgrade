// Ready and fixed: `Show link` says what stands after the page's name in the address, `Back` is the browser's own Back.
const link = document.querySelector("#link");

document.querySelector("#show-link").addEventListener("click", () => {
  link.textContent = location.hash === "" ? "no # in the address" : location.hash;
});
document.querySelector("#back").addEventListener("click", () => history.back());
