// The passes and their rules. Both versions of the API use this one file. You cannot change it.
//
// A pass: { id: 1, holder: "Asha Kale", zones: ["A", "B"], pricePaise: 90000, status: "active" }
// status is "active" or "paused".

export class PassError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code; // "bad_pass" or "not_found"
  }
}

const ZONES = ["A", "B", "C"];
const passes = [];

const isGood = ({ holder, zones, pricePaise }) =>
  typeof holder === "string" && holder.trim() !== "" &&
  Array.isArray(zones) && zones.length > 0 && zones.every((zone) => ZONES.includes(zone)) &&
  Number.isInteger(pricePaise) && pricePaise > 0;

function find(id) {
  const pass = passes.find((each) => String(each.id) === String(id));
  if (pass === undefined) throw new PassError("not_found", "No such pass");
  return pass;
}

export function createPass({ holder, zones, pricePaise }) {
  if (!isGood({ holder, zones, pricePaise })) throw new PassError("bad_pass", "A pass needs a name, a zone and a price");
  const pass = { id: passes.length + 1, holder, zones, pricePaise, status: "active" };
  passes.push(pass);
  return structuredClone(pass);
}

export const listPasses = () => structuredClone(passes);

export const getPass = (id) => structuredClone(find(id));

export function pausePass(id) {
  const pass = find(id);
  pass.status = "paused";
  return structuredClone(pass);
}
