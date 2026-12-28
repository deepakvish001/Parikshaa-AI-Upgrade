import { BadAddress, LabFault } from "./errors.js";
import { get } from "./network.js";

const hosts = (process.env.LAB_HOSTS ?? "").split(",").map((host) => host.trim()).filter((host) => host !== "");
const MOST_REDIRECTS = 3;

/** The address as a URL, if we may ask it. A short one counts from `base`. */
function allowed(address, base) {
  if (!URL.canParse(address, base)) throw new BadAddress();
  const url = new URL(address, base);
  const ours = url.protocol === "https:" && hosts.includes(url.hostname) && url.port === "";
  if (!ours || url.username !== "" || url.password !== "") throw new BadAddress();
  return url;
}

const ask = (url) => get(url).catch(() => { throw new LabFault(); });

/** Fetches the report from this address and gives its text. */
export async function fetchReport(address) {
  let url = allowed(address);
  for (let redirects = 0; redirects <= MOST_REDIRECTS; redirects++) {
    const { status, headers, body } = await ask(url);
    if (status === 200) return body;
    if (status < 300 || status > 399 || !headers.location) throw new LabFault();
    url = allowed(headers.location, url); // the next address is as strange as the first
  }
  throw new LabFault();
}
