import { listen } from "./votes";

const said = document.querySelector("#said");
if (said !== null) listen(document.querySelectorAll(".dish"), said);
