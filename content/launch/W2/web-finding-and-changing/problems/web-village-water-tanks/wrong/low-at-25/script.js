function fillTanks() {
  for (const tank of document.querySelectorAll(".tank")) {
    const share = (Number(tank.dataset.litres) / Number(tank.dataset.holds)) * 100;
    const percent = Math.min(Math.round(share), 100);

    tank.style.setProperty("--level", `${percent}%`);
    if (percent <= 25) tank.style.setProperty("--water", "orangered");
    tank.querySelector(".percent").textContent = `${percent}%`;
  }
}

// The tanks are not there yet. The browser says when it has read the whole page.
document.addEventListener("DOMContentLoaded", fillTanks);
