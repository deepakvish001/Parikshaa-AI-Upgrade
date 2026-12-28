import { get } from "./network.js";

/** Fetches the report from this address and gives its text. */
export async function fetchReport(address) {
  const answer = await get(address);
  if (answer.headers.location) return fetchReport(answer.headers.location);
  return answer.body;
}
