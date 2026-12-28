// The three buttons at the desk. Each press calls one of your functions with the next person of the day.
const walkIns = ["Tara", "Joseph", "Nasreen", "Bhola", "Kavya", "Imran"];
const urgentOnes = ["Baby Ishaan", "Dadi Shanta", "Raju"];
let given = 6;
let urgentGiven = 0;

document.querySelector("#next").addEventListener("click", () => callNext());

document.querySelector("#give").addEventListener("click", () => {
  const name = walkIns[(given - 6) % walkIns.length];
  given += 1;
  addToken(String(given), name);
});

document.querySelector("#urgent").addEventListener("click", () => {
  const name = urgentOnes[urgentGiven % urgentOnes.length];
  urgentGiven += 1;
  addUrgent(`U${urgentGiven}`, name);
});
