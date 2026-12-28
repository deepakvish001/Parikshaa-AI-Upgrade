export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export const week: readonly Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The plan of this year's page. `tiffins` is a whole number from 0 to 6; 0 is a pause. */
export interface Plan {
  version: 2;
  days: Day[];
  tiffins: number;
  note: string;
}

/** What last year's page saved. It had the days in one text, such as "Mon, Wed", and no version. */
export interface LastYearsPlan {
  days: string;
  perDay: number;
  note?: string;
}

/** The plan for someone new, and for someone whose plan cannot be read. */
export const usual: Plan = { version: 2, days: ["Mon", "Tue", "Wed", "Thu", "Fri"], tiffins: 1, note: "" };

function field(label: string, control: HTMLElement): HTMLElement {
  const box = document.createElement("label");
  box.className = "field";
  box.append(label, control);
  return box;
}

/** The form that shows a plan. It calls `changed` with a new plan after every change. */
export function planForm(plan: Plan, changed: (plan: Plan) => void): HTMLElement {
  const form = document.createElement("form");
  form.addEventListener("submit", (event) => event.preventDefault());

  const set = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = "Days";
  const row = document.createElement("div");
  row.className = "days";
  const boxes = week.map((day) => {
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = plan.days.includes(day);
    const label = document.createElement("label");
    label.append(box, day);
    row.append(label);
    return { day, box };
  });
  set.append(legend, row);

  const tiffins = document.createElement("select");
  for (let n = 0; n <= 6; n += 1) tiffins.add(new Option(String(n), String(n), false, n === plan.tiffins));

  const note = document.createElement("input");
  note.type = "text";
  note.value = plan.note;

  const sum = document.createElement("p");
  sum.className = "sum";
  const add = (now: Plan): void => {
    sum.textContent = `Tiffins a week: ${now.days.length * now.tiffins}`;
  };

  form.append(set, field("Tiffins a day", tiffins), field("Note for the cook", note), sum);
  form.addEventListener("input", () => {
    const now: Plan = {
      version: 2,
      days: boxes.filter(({ box }) => box.checked).map(({ day }) => day),
      tiffins: Number(tiffins.value),
      note: note.value,
    };
    add(now);
    changed(now);
  });
  add(plan);
  return form;
}
