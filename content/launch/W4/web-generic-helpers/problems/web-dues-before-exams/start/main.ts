import { bills, fines } from "./data";
import { late, leftToPay } from "./dues";

const today = document.querySelector<HTMLSelectElement>("#today")!;

function fill(id: string, lines: string[]): void {
  const rows = (lines.length > 0 ? lines : ["Nothing late"]).map((text) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  });
  document.getElementById(id)!.replaceChildren(...rows);
}

function write(id: string, text: string): void {
  document.getElementById(id)!.textContent = text;
}

function show(): void {
  const lateFines = late(fines, today.value);
  const lateBills = late(bills, today.value);
  const lateMoney = leftToPay([...lateFines, ...lateBills]);

  fill("library", lateFines.map((fine) => `${fine.book}, shelf ${fine.shelf}: ₹${leftToPay([fine])}`));
  fill("hostel", lateBills.map((bill) => `${bill.what}, room ${bill.room}: ₹${leftToPay([bill])}`));
  write("late", `₹${lateMoney}`);
  write("all", `₹${leftToPay([...fines, ...bills])}`);
  write("ticket", lateFines.length + lateBills.length === 0 ? "The hall ticket can be given." : "Clear the late dues first.");
}

today.addEventListener("change", show);
show();
