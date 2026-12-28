// The type of a value in the words of a shape.
function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (Number.isInteger(value)) return "integer";
  return typeof value;
}

// The places where an answer does not fit its shape: ["answer.fare", "answer.stops[1].name"]
export function faults(shape, answer, place = "answer") {
  if (typeOf(answer) !== shape.type) return [place];
  if (shape.enum && !shape.enum.includes(answer)) return [place];
  if (shape.type === "array") {
    return answer.flatMap((item, i) => faults(shape.items, item, `${place}[${i}]`));
  }
  if (shape.type === "object") {
    return Object.entries(shape.properties).flatMap(([name, inner]) => {
      const at = `${place}.${name}`;
      if (Object.hasOwn(answer, name)) return faults(inner, answer[name], at);
      return shape.required.includes(name) ? [at] : [];
    });
  }
  return [];
}

// The places where an old app breaks: ["request.phone", "response.stops[].name"]
export function breaks(before, after) {
  return [...compare(before.request, after.request, "request", true), ...compare(before.response, after.response, "response", false)];
}

function compare(before, after, place, isRequest) {
  if (before.type !== after.type) return [place];
  if (before.type === "array") return compare(before.items, after.items, `${place}[]`, isRequest);
  if (before.type !== "object") {
    const [wide, narrow] = isRequest ? [before.enum, after.enum] : [after.enum, before.enum];
    return narrow && !wide?.every((value) => narrow.includes(value)) ? [place] : [];
  }
  const found = [];
  for (const name of new Set([...Object.keys(before.properties), ...Object.keys(after.properties)])) {
    const at = `${place}.${name}`;
    const [was, is] = [before.required.includes(name), after.required.includes(name)];
    if (was && !(name in after.properties)) found.push(at);
    else if (isRequest ? is && !was : was && !is) found.push(at);
    else if (name in before.properties && name in after.properties) {
      found.push(...compare(before.properties[name], after.properties[name], at, isRequest));
    }
  }
  return found;
}
