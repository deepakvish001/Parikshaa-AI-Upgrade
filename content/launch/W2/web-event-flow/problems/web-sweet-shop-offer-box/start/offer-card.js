// Given: fills #offer-box. "Next offer" throws the old content away, its own button too, and draws everything new.
const OFFERS = [
  { sweet: "Kaju katli", deal: "Half a kilo for ₹430", until: "Till 8 pm" },
  { sweet: "Motichoor laddu", deal: "12 pieces, pay for 10", until: "Till the tray is empty" },
  { sweet: "Rasgulla", deal: "₹15 a piece from 6 pieces", until: "Till closing time" },
];

function drawOffer(box, number) {
  const { sweet, deal, until } = OFFERS[number];

  const title = document.createElement("h2");
  title.textContent = sweet;
  const price = document.createElement("p");
  price.className = "deal";
  price.textContent = deal;
  const time = document.createElement("p");
  time.textContent = until;

  const next = document.createElement("button");
  next.type = "button";
  next.textContent = "Next offer";
  next.addEventListener("click", () => {
    drawOffer(box, (number + 1) % OFFERS.length);
    box.querySelector("button").focus();
  });

  box.replaceChildren(title, price, time, next);
}

drawOffer(document.querySelector("#offer-box"), 0);
