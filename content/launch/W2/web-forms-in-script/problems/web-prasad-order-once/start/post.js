// The temple counter. This file is fixed.
//
// sendOrder(order, done) sends an order such as { name: "Asha", item: "Besan laddu", pin: "411002" }.
// Half a second later it calls done(error, receipt):
//   accepted:  done(null, "P-101")
//   sent back: done("why it came back")
//
// To try it: a PIN code from 19... is sent back the first time, and one from 99... every time.
const sendOrder = (() => {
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
    setTimeout(() => {
      if (error !== null) {
        done(error);
      } else {
        accepted += 1;
        done(null, `P-${100 + accepted}`);
      }
    }, 500);
  };
})();
