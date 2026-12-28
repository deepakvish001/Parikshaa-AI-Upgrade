const ticket = document.querySelector("#ticket");
const message = document.querySelector("#message");

function onTap(spot) {
  const berth = spot.matches(".berth") ? spot : spot.parentElement;
  if (!berth.matches(".berth")) return;

  const { number, kind } = berth.dataset;

  if (berth.matches(".booked")) {
    message.textContent = `Berth ${number} is taken`;
    return;
  }
  if (berth.matches(".ladies .berth")) {
    message.textContent = `Berth ${number} is kept for ladies`;
    return;
  }

  const old = document.querySelector(".berth.mine");
  if (old !== null) old.classList.remove("mine");
  berth.classList.add("mine");

  const bay = berth.closest(".bay").querySelector(".bay-title").textContent;
  ticket.textContent = `Berth ${number}, ${kind}, ${bay}`;
  message.textContent = "";
}
