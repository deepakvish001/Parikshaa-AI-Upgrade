const queue = document.querySelector("#queue");
const empty = document.querySelector("#empty");
const now = document.querySelector("#now");

function makeToken(number, name) {
  const token = document.createElement("li");
  token.className = "token";

  const numberPart = document.createElement("span");
  numberPart.className = "number";
  numberPart.textContent = number;

  const namePart = document.createElement("span");
  namePart.className = "name";
  namePart.textContent = name;

  token.append(numberPart, namePart);
  return token;
}

function addToken(number, name) {
  queue.append(makeToken(number, name));
}

function addUrgent(number, name) {
  const token = makeToken(number, name);
  token.classList.add("urgent");
  queue.prepend(token);
}

function callNext() {
  const first = queue.querySelector(".token");
  if (first === null) return;

  now.textContent = `Token ${first.querySelector(".number").textContent}, please come in`;
  first.remove();
  if (queue.querySelector(".token") === null) empty.hidden = false;
}
