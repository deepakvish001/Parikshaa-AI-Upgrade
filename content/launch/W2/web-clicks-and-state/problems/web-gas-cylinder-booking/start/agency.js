// The gas agency. sendBooking(id, done) sends one request for "home", "stall" or "mess".
// Later it calls done(answer): { ok: true, number: 4071 } or { ok: false, reason: "The line is busy" }.
// An answer comes by itself after 3 seconds. The button "Answer now" brings all the waiting answers at once.
const sendBooking = (() => {
  const numbers = { home: 4071, stall: 4072, mess: 4073 };
  const busy = { home: 0, stall: 0, mess: 1 }; // how many requests fail at first
  const line = document.querySelector("#requests");
  const answerNow = document.querySelector("#answer-now");
  const waiting = new Set();
  let requests = 0;

  // A press here does not take the keyboard focus away from the card.
  answerNow.addEventListener("mousedown", (event) => event.preventDefault());
  answerNow.addEventListener("click", () => {
    for (const answer of [...waiting].reverse()) answer();
  });

  return (id, done) => {
    requests += 1;
    line.textContent = requests === 1 ? "1 request" : `${requests} requests`;
    const ok = busy[id] === 0;
    if (!ok) busy[id] -= 1;

    const answer = () => {
      clearTimeout(timer);
      waiting.delete(answer);
      done(ok ? { ok, number: numbers[id] } : { ok, reason: "The line is busy" });
    };
    const timer = setTimeout(answer, 3000);
    waiting.add(answer);
  };
})();
