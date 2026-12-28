import { addPoint, say, teamOf } from "./board";

/** Start opens the buzzers, Stop closes them. */
export function listen(start: Element, stop: Element): void {
  const onKey = (event: KeyboardEvent): void => {
    const team = teamOf(event.key.toLowerCase());
    if (team === undefined) return;
    document.removeEventListener("keydown", onKey);
    addPoint(team);
    say(`${team.name} was first`);
  };

  start.addEventListener("click", () => {
    document.addEventListener("keydown", onKey);
    say("Buzzers open");
  });

  stop.addEventListener("click", () => {
    document.removeEventListener("keydown", onKey);
    say("Buzzers closed");
  });
}
