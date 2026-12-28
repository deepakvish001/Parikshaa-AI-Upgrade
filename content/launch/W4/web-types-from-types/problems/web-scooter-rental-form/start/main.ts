import { rentalCheckers } from "./checkers";
import type { RentalForm, ReturnForm } from "./forms";
import { connect } from "./page";
import { returnCheckers } from "./return";

const input = (id: string) => document.querySelector<HTMLInputElement>(`#${id}`)!;
const amount = (id: string) => (input(id).value === "" ? null : input(id).valueAsNumber);

const readRental = (): RentalForm => ({
  name: input("name").value,
  age: amount("age"),
  hours: amount("hours"),
  pillion: input("pillion").checked,
  helmets: amount("helmets"),
});

const readReturn = (): ReturnForm => ({
  bill: input("bill").value,
  before: amount("before"),
  after: amount("after"),
});

connect("#rental", readRental, rentalCheckers, (form) => `Booked for ${form.name.trim()}. Hours: ${form.hours}, helmets: ${form.helmets}.`);
connect("#return", readReturn, returnCheckers, (form) => `Bill ${form.bill.trim()} is closed. Kilometres: ${Number(form.after) - Number(form.before)}.`);
