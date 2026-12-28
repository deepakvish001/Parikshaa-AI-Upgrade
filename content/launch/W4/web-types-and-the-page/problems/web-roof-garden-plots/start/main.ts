import { listen } from "./map";

const map = document.querySelector("#map");
const said = document.querySelector("#said");
if (map !== null && said !== null) listen(map, said);
