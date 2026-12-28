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

// In a request the old app writes and the new server reads. In a response it is the other way round.
export function breaks(before, after) {
  return [
    ...misfits(before.request, after.request, "request"),
    ...misfits(after.response, before.response, "response", true),
  ];
}

// The places where someone who reads by one shape does not understand all that is sent by the other.
function misfits(sent, read, place, swapped = false) {
  if (sent.type !== read.type) return [place];
  // A value that is gone breaks whoever uses it.
  const [before, after] = swapped ? [read, sent] : [sent, read];
  if (after.enum && !before.enum?.every((value) => after.enum.includes(value))) return [place];
  if (read.type === "array") return misfits(sent.items, read.items, `${place}[]`, swapped);
  if (read.type === "object") {
    return Object.entries(read.properties).flatMap(([name, inner]) => {
      const at = `${place}.${name}`;
      if (read.required.includes(name) && !sent.required.includes(name)) return [at];
      return Object.hasOwn(sent.properties, name) ? misfits(sent.properties[name], inner, at, swapped) : [];
    });
  }
  return [];
}
