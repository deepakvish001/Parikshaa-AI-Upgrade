// The shop's phone. It is outside React: each call sends one real message, and nobody can take it back.
const list = document.querySelector("#sent");

/** Sends one SMS to the number. */
export function sendSms(mobile, text) {
  const item = document.createElement("li");
  const to = document.createElement("span");
  to.className = "sms-to";
  to.textContent = `To ${mobile}`;
  const words = document.createElement("span");
  words.className = "sms-text";
  words.textContent = text;
  item.append(to, words);
  list.append(item);
  document.querySelector("#none").hidden = true;
  document.querySelector("#how-many").textContent = String(list.children.length);
}
