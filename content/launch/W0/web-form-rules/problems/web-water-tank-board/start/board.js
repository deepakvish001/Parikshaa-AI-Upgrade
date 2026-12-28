// Works out the tanker cost and writes it into the element with the id "cost".
const tankers = document.querySelector("#tankers");
const rate = document.querySelector("#rate");
const cost = document.querySelector("#cost");

function update() {
  if (cost) cost.textContent = `₹${tankers.value * rate.value}`;
}

tankers.addEventListener("input", update);
rate.addEventListener("input", update);
update();
