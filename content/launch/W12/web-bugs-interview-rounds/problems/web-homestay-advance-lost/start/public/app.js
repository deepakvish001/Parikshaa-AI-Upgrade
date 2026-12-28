const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${Math.abs(n).toLocaleString("en-IN")}`;
const day = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const kinds = { advance: "Advance", final: "At leaving" };
let open = null;

async function send(method, path, body) {
  const answer = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  return { ok: answer.ok, data: await answer.json() };
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function dueText(due) {
  if (due === 0) return "Paid";
  return due > 0 ? `${rupees(due)} due` : `Give back ${rupees(due)}`;
}

async function showList() {
  const { data } = await send("GET", "/api/bookings");
  $("bookings").replaceChildren(...data.map(({ id, guest, room, from, to, due }) => {
    const button = make("button", "");
    button.type = "button";
    button.append(make("strong", guest), make("span", `${id} · ${room}, ${day(from)} to ${day(to)}`), make("em", dueText(due)));
    if (id === open) button.setAttribute("aria-current", "true");
    button.addEventListener("click", () => {
      open = id;
      $("says").textContent = "";
      show();
    });
    const li = make("li", "");
    li.append(button);
    return li;
  }));
}

function paymentLine({ id, kind, amount, on }) {
  const li = make("li", "");
  const cancel = make("button", "Cancel");
  cancel.type = "button";
  cancel.setAttribute("aria-label", `Cancel payment ${id}`);
  cancel.addEventListener("click", () => act("POST", `/api/payments/${id}/cancel`, undefined, `Payment ${id} is cancelled`));
  li.append(make("span", `${id} · ${day(on)}`), make("span", kinds[kind]), make("strong", rupees(amount)), cancel);
  return li;
}

async function showBill() {
  const { data: bill } = await send("GET", `/api/bookings/${open}/bill`);
  $("guest").textContent = bill.guest;
  $("stay").textContent = `Booking ${bill.id}, ${bill.room}, ${day(bill.from)} to ${day(bill.to)}`;
  $("nights").textContent = `${bill.nights} nights at ${rupees(bill.rate)}`;
  $("total").textContent = rupees(bill.total);
  $("advance").textContent = rupees(bill.advance);
  $("final").textContent = rupees(bill.final);
  $("due-says").textContent = bill.due < 0 ? "Give back" : "Still to pay";
  $("due").textContent = rupees(bill.due);
  $("payments").replaceChildren(...bill.payments.map(paymentLine));
  $("bill").hidden = false;
}

const show = () => Promise.all([showList(), showBill()]);

async function act(method, path, body, done) {
  const { ok, data } = await send(method, path, body);
  $("says").textContent = ok ? done : data.error;
  await show();
}

$("pay").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { kind, amount } = event.currentTarget.elements;
  await act("POST", `/api/bookings/${open}/payments`, { kind: kind.value, amount: amount.valueAsNumber }, "Payment taken");
  amount.value = "";
});

await showList();
