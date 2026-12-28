import { listen } from "./buzzer";

const start = document.querySelector("#start");
const stop = document.querySelector("#stop");
if (start !== null && stop !== null) listen(start, stop);
