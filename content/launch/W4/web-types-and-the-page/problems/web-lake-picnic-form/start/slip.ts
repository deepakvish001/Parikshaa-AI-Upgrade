/** What the class needs to know about one person. */
export interface Slip {
  name: string;
  /** `null` when the person comes alone. */
  guest: string | null;
  /** Everything that was ticked, perhaps nothing. */
  bring: string[];
  bus: boolean;
}

/** Shows the slip beside the form, in place of the one before. */
export function showSlip(slip: Slip): void {
  const lines = [
    slip.name,
    slip.guest === null ? "Comes alone" : `Guest: ${slip.guest}`,
    slip.bring.length === 0 ? "Brings nothing" : `Brings ${slip.bring.length}: ${slip.bring.join(", ")}`,
    slip.bus ? "Seat on the bus" : "Finds their own way",
  ];
  const items = lines.map((line) => {
    const item = document.createElement("li");
    item.textContent = line;
    return item;
  });
  document.querySelector("#slip")?.replaceChildren(...items);
}
