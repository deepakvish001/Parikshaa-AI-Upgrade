let onTheWay = [];

// Sends a runner down the jetty. When he is at the boat, `arrived` is called.
export function sendRunner(arrived) {
  onTheWay.push(arrived);
}

// The walk is over: all runners arrive, in the order in which they left.
export function runnersArrive() {
  const there = onTheWay;
  onTheWay = [];
  there.forEach((arrived) => arrived());
}
