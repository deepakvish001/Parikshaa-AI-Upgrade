import { draw } from "./card";
import { load, view } from "./state";

const jetty = document.querySelector<HTMLSelectElement>("#jetty")!;
let turn = 0;

function ask(): void {
  // A late answer of a jetty chosen before is left out here.
  const mine = ++turn;
  void load(jetty.value, (state) => {
    if (mine === turn) draw(view(state));
  });
}

jetty.addEventListener("change", ask);
ask();
