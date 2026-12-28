import { addPoint, say, teamOf } from "./board";

/** Start opens the buzzers, Stop closes them. */
export function listen(start: Element, stop: Element): void {
  start.addEventListener("click", () => {
    const close = (): void => document.removeEventListener("keydown", onKey);
    const onKey = (event: KeyboardEvent): void => {
      const team = teamOf(event.key.toLowerCase());
      if (team === undefined) return;
      close();
      addPoint(team);
      say(`${team.name} was first`);
    };

    document.addEventListener("keydown", onKey);
    stop.addEventListener("click", close);
    say("Buzzers open");
  });

  stop.addEventListener("click", () => say("Buzzers closed"));
}
