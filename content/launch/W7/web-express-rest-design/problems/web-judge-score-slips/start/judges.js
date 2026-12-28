// Each judge has a token on a card and sits at one event.
const judges = new Map([
  ["mk-red-61", { name: "Sunanda Patil", event: "mallakhamb" }],
  ["mk-blue-27", { name: "Arjun Khot", event: "mallakhamb" }],
  ["yg-green-88", { name: "R. Meenakshi", event: "yogasana" }],
]);

// The judge with this token, or undefined.
export function judgeByToken(token) {
  return judges.get(token);
}
