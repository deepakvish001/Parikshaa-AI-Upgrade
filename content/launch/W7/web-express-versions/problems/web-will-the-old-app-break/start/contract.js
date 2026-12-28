// The places where an answer does not fit its shape: ["answer.fare", "answer.stops[1].name"]
export function faults(shape, answer) {
  return [];
}

// The places where an old app breaks: ["request.phone", "response.stops[].name"]
// before and after are both { request: shape, response: shape }.
export function breaks(before, after) {
  return [];
}
