/** The words of a tower's call, for example "Fog near the top". */
export type OnCall = (words: string) => void;

const lines = [1, 2, 3].map((tower) => ({ tower, joined: 0, open: new Set<{ onCall: OnCall }>() }));
const words = ["Fog near the top", "Cabin 7 is swinging", "Strong wind", "40 people are waiting", "Rain has started", "The view is clear"];
let calls = 0;
let beeps = 0;

/** Joins the channel of a tower. From then on `onCall` runs at each call. Gives back a function that hangs up. */
export function connect(tower: number, onCall: OnCall): () => void {
  const line = lines[tower - 1];
  const joined = { onCall };
  line.open.add(joined);
  line.joined += 1;
  draw();
  return () => {
    line.open.delete(joined);
    draw();
  };
}

/** One beep in the control room. */
export function beep() {
  beeps += 1;
  draw();
}

function draw() {
  document.querySelector("#lines")!.replaceChildren(
    ...lines.map(({ tower, joined, open }) => {
      const item = document.createElement("li");
      const state = open.size === 0 ? "closed" : open.size === 1 ? "open" : `open ${open.size} times over`;
      item.id = `tower-${tower}`;
      item.className = open.size > 0 ? "open" : "";
      item.textContent = `Tower ${tower}: ${state}, joined ${joined} ${joined === 1 ? "time" : "times"}`;
      document.querySelector(`[data-lamp="${tower}"]`)!.classList.toggle("open", open.size > 0);
      return item;
    }),
  );
  document.querySelector("#beeps")!.textContent = `Beeps: ${beeps}`;
}

document.querySelector(".callers")!.addEventListener("click", (event) => {
  const button = (event.target as Element).closest<HTMLElement>("[data-call]");
  if (button === null) return;
  const { tower, open } = lines[Number(button.dataset.call) - 1];
  const said = words[calls++ % words.length];
  document.querySelector("#heard")!.textContent = `Tower ${tower} said: ${said}. ${open.size > 0 ? "The control room heard it." : "Nobody was listening."}`;
  for (const { onCall } of [...open]) onCall(said);
});
draw();
