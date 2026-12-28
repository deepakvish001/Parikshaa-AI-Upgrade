/** The line from the control room. Whoever joins it gives three functions, and the buttons here call them. */
export interface OnTheLine {
  add: (text: string) => void;
  playNext: () => void;
  clear: () => void;
}

const joined = new Set<OnTheLine>();
let times = 0;

export function joinLine(desk: OnTheLine) {
  joined.add(desk);
  times += 1;
  document.getElementById("joined")!.textContent = `Joined ${times} ${times === 1 ? "time" : "times"}`;
  return () => void joined.delete(desk);
}

const onClick = (id: string, call: (desk: OnTheLine) => void) =>
  document.getElementById(id)!.addEventListener("click", () => [...joined].forEach(call));

onClick("send-one", (desk) => desk.add("Katni local, platform 1"));
onClick("send-three", (desk) => {
  desk.add("Goods train, stand back");
  desk.add("Satna fast, platform 2");
  desk.add("Lost umbrella, ticket window");
});
onClick("skip-two", (desk) => {
  desk.playNext();
  desk.playNext();
});
onClick("stop", (desk) => desk.clear());
