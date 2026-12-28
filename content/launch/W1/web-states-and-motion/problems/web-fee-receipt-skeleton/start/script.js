// The office answers when the button is pressed. While we wait, #receipt has aria-busy="true".
const receipts = [
  { student: "Asha Kulkarni", roll: "TC-23-0417", term: "Semester 5", date: "14 July 2026", address: "Kaveri Hostel, Room 214\nStation Road, Hospet", total: "₹18,450" },
  { student: "Imran Shaikh", roll: "TC-24-0082", term: "Semester 3", date: "3 July 2026", address: "12 Fort Lane\nGangavathi", total: "₹9,700" },
];
const receipt = document.querySelector("#receipt");
const status = document.querySelector("#status");
const office = document.querySelector("#office");
let next = 0;

office.addEventListener("click", () => {
  const waiting = receipt.getAttribute("aria-busy") === "true";
  if (waiting) {
    for (const [id, text] of Object.entries(receipts[next])) document.getElementById(id).textContent = text;
    status.textContent = `Receipt of ${receipts[next].student}`;
    next = (next + 1) % receipts.length;
  } else {
    // The old values stay in the page until the new ones come.
    status.textContent = "Asking the office…";
  }
  receipt.setAttribute("aria-busy", String(!waiting));
  office.textContent = waiting ? "Ask for the next receipt" : "Let the office answer";
});
