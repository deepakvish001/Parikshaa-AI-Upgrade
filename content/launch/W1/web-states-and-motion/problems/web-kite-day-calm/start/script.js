// "Next notice" puts a new notice in the place of the old one, so it comes in again.
const notices = ["Wind today: 14 km/h from the west", "Glass-coated string is not allowed", "Hot undhiyu at the east gate from noon"];
let at = 0;

document.querySelector("#next").addEventListener("click", () => {
  at = (at + 1) % notices.length;
  const old = document.querySelector("#notice");
  const fresh = old.cloneNode();
  fresh.textContent = notices[at];
  old.replaceWith(fresh);
});
