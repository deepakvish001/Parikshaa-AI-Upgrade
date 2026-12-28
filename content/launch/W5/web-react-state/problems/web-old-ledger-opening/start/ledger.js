// Each book holds the lines of last year: money in is plus, money out is minus.
const books = {
  "Seed shop": [500, 240, -80, 320, -120],
  "Flour mill": [300, -45, 160],
  "Tea stall": [90, -60, -30],
};

const trips = document.querySelector("#trips");
document.querySelector("#zero").addEventListener("click", () => {
  trips.textContent = "0";
});

// Walks to the cupboard, reads the whole book and gives its old balance as a number.
// Each call is one more trip, and takes a little time.
export function readLedger(book) {
  trips.textContent = String(Number(trips.textContent) + 1);
  const end = performance.now() + 40;
  while (performance.now() < end) {
    // walking
  }
  return books[book].reduce((sum, line) => sum + line, 0);
}
