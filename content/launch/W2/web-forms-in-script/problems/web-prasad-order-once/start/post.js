// The temple counter. This file is fixed.
//
// sendOrder(order, done) sends an order such as { name: "Asha", item: "Besan laddu", pin: "411002" }.
// Two seconds later it calls done(error, receipt):
//   accepted:  done(null, "P-101")
//   sent back: done("why it came back")
//
// To try it: a PIN code from 19... is sent back the first time, and one from 99... every time.
const sendOrder = (() => {
  // Answers on their way. The button "2 seconds later" brings them now, so that nobody has to wait.
  const waiting = new Map();

  function bring(id) {
    const answer = waiting.get(id);
    waiting.delete(id);
    clearTimeout(id);
    if (answer) answer();
  }

  function answerLater(answer) {
    const id = setTimeout(() => bring(id), 2000);
    waiting.set(id, answer);
  }

  document.querySelector("#later").addEventListener("click", () => {
    for (const id of [...waiting.keys()]) setTimeout(() => bring(id), 0);
  });

  const triedBefore = new Set();
  let arrived = 0;
  let accepted = 0;

  function answerTo(pin) {
    if (pin.startsWith("99")) return "We cannot post to an army PIN code";
    if (pin.startsWith("19") && !triedBefore.has(pin)) {
      triedBefore.add(pin);
      return "The van to the hills was full. Please send it again";
    }
    return null;
  }

  return (order, done) => {
    arrived += 1;
    document.querySelector("#counter").textContent = `Orders at the counter: ${arrived}`;
    const line = document.createElement("li");
    line.textContent = `${order.name}, ${order.item}, ${order.pin}`;
    document.querySelector("#reached").append(line);

    const error = answerTo(String(order.pin));
    answerLater(() => {
      if (error !== null) {
        done(error);
      } else {
        accepted += 1;
        done(null, `P-${100 + accepted}`);
      }
    });
  };
})();
