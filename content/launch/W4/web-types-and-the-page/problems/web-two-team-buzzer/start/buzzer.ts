import { addPoint, say, teamOf } from "./board";

/** Start opens the buzzers, Stop closes them. */
export function listen(start: Element, stop: Element): void {
  start.addEventListener("click", () => {
    say("Buzzers open");
    document.addEventListener("keydown", (event: Event) => {
      const team = teamOf(event.key);
      addPoint(team);
      say(`${team.name} was first`);
    });
  });

  stop.addEventListener("click", () => {
    say("Buzzers closed");
  });
}
