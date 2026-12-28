export interface Singer {
  name: string;
  song: string;
}

export const singers: Singer[] = [
  { name: "Asha", song: "Boat song of the river" },
  { name: "Bikram", song: "Rain on the tin roof" },
  { name: "Charu", song: "Lamp by the window" },
];

const log = document.getElementById("log")!;

/** Writes one more line at the end of the backstage log. */
export function say(line: string): void {
  const item = document.createElement("li");
  item.textContent = line;
  log.append(item);
}

document.getElementById("clear")!.addEventListener("click", () => log.replaceChildren());
