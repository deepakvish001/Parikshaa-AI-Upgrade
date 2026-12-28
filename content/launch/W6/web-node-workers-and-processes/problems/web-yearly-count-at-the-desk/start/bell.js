// The bell on the desk rings every 10 ms, as long as nothing keeps Node busy.
let last;
let longest = 0;

function ring() {
  const now = performance.now();
  longest = Math.max(longest, now - last);
  last = now;
}

export function hangUpTheBell() {
  last = performance.now();
  setInterval(ring, 10);
}

// The longest silence so far, and whether it was at most 250 ms.
export function askTheBell() {
  ring();
  return { onTime: longest <= 250, longestSilence: `${Math.round(longest)} ms` };
}
