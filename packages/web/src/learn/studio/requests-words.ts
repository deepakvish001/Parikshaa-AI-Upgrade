import type { Tri } from "../screens.ts";

/** The words of a Node problem's Requests panel, loaded with it. */
export const RW = {
  method: ["Method"],
  path: ["Path"],
  headers: ["Headers, one a line"],
  body: ["Body"],
  withBody: ["Headers and body"],
  send: ["Send"],
  sending: ["Sending…"],
  sendNote: ["Your program is started for each request, so what it kept in memory for the one before is gone."],
  requestsEmpty: ["Run your code to see each check's requests and your answers, or send a request of your own."],
  yourRequest: ["Your request"],
  noRequests: ["No request was sent."],
  answerNone: ["No answer"],
  ms: ["{n} ms"],
  empty: ["(empty)"],
  asked: ["Request"],
  answered: ["Answer"],
  log: ["What your program printed"],
  logEmpty: ["It printed nothing."],
} as const satisfies Record<string, Tri>;
