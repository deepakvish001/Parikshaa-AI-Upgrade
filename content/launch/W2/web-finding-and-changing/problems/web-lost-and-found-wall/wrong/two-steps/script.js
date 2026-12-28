const wall = document.querySelector("#wall");
const template = document.querySelector("#notice");

function makeNotice(notice) {
  const card = template.content.querySelector(".notice").cloneNode(true);
  card.classList.add(notice.kind);
  card.querySelector(".item").textContent = notice.item;
  card.querySelector(".words").textContent = notice.words;
  card.querySelector(".from").textContent = notice.from;
  return card;
}

function showNotices(list) {
  const cards = document.createDocumentFragment();
  for (const notice of list) cards.append(makeNotice(notice));
  wall.textContent = "";
  wall.append(cards);
}
