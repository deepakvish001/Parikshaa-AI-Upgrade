// The gas agency. sendBooking(id, done) sends one request for "home", "stall" or "mess".
// Later it calls done(answer): { ok: true, number: 4071 } or { ok: false, reason: "The line is busy" }.
const sendBooking = (() => {
  const answers = {
    home: { after: 1400, number: 4071, busy: 0 },
    stall: { after: 1700, number: 4072, busy: 0 },
    mess: { after: 1400, number: 4073, busy: 1 }, // the first request fails
  };
  const line = document.querySelector("#requests");
  let requests = 0;

  return (id, done) => {
    const kitchen = answers[id];
    requests += 1;
    line.textContent = requests === 1 ? "1 request" : `${requests} requests`;
    const ok = kitchen.busy === 0;
    if (!ok) kitchen.busy -= 1;
    setTimeout(() => done(ok ? { ok, number: kitchen.number } : { ok, reason: "The line is busy" }), kitchen.after);
  };
})();
