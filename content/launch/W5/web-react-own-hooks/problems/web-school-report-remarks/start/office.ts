/** The school office: it keeps the remark of each pupil and writes a line for each save that arrives. */
let remarks: Readonly<Record<string, string>> = { Asha: "", Imran: "Good at maths", Zoya: "" };
const listeners = new Set<() => void>();
const list = document.getElementById("office")!;

export const getRemarks = () => remarks;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function sendToOffice(pupil: string, remark: string) {
  remarks = { ...remarks, [pupil]: remark };
  const line = document.createElement("li");
  line.textContent = `${pupil}: ${remark === "" ? "no remark" : remark}`;
  list.append(line);
  document.getElementById("office-none")!.hidden = true;
  for (const listener of listeners) listener();
}
