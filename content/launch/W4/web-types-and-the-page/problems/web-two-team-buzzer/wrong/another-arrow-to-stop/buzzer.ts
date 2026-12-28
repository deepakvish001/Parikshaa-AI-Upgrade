import { addPoint, say, teamOf } from "./board";

function press(key: string): void {
  const team = teamOf(key.toLowerCase());
  if (team === undefined) return;
  addPoint(team);
  say(`${team.name} was first`);
}

/** Start opens the buzzers, Stop closes them. */
export function listen(start: Element, stop: Element): void {
  start.addEventListener("click", () => {
    document.addEventListener("keydown", (event) => press(event.key));
    say("Buzzers open");
  });

  stop.addEventListener("click", () => {
    document.removeEventListener("keydown", (event) => press(event.key));
    say("Buzzers closed");
  });
}
