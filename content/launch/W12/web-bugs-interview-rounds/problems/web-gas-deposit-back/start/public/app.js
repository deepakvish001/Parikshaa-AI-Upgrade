const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const day = (text) => new Date(`${text}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const read = async (url) => (await fetch(url)).json();

function make(tag, text = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

async function showHome() {
  const home = await read(`/api/connections/${$("home").value}`);
  $("home-title").textContent = `${home.name}, ${home.consumerNo}`;
  $("held").textContent = rupees(home.depositHeld);
  $("unpaid").textContent = rupees(home.unpaid);
  $("cylinders").replaceChildren(...home.cylinders.map(({ serial, deposit, givenOn, returnedOn }) => {
    const box = make("input");
    box.type = "checkbox";
    box.name = "serial";
    box.value = serial;
    box.disabled = returnedOn !== null;
    const label = make("label");
    const when = returnedOn === null ? `given ${day(givenOn)}` : `returned ${day(returnedOn)}`;
    label.append(box, make("b", serial), make("span", rupees(deposit)), make("small", when));
    return label;
  }));
  document.querySelector("#return button").disabled = home.depositHeld === 0;
}

async function showReceipts() {
  const { paidOut, receipts } = await read("/api/receipts");
  $("paid-out").textContent = `${rupees(paidOut)} paid out in all`;
  $("receipts").replaceChildren(...receipts.toReversed().map((receipt) => {
    const item = make("li");
    const bills = receipt.bills > 0 ? `, less bills ${rupees(receipt.bills)}` : "";
    item.append(
      make("b", `No. ${receipt.no}`),
      make("strong", rupees(receipt.paid)),
      make("span", `${receipt.consumerNo}: ${receipt.serials.join(", ")}`),
      make("small", `${day(receipt.on)}. Deposit ${rupees(receipt.deposit)}${bills}`),
    );
    return item;
  }));
}

$("home").addEventListener("change", () => {
  $("message").textContent = "";
  showHome();
});

$("return").addEventListener("submit", async (event) => {
  event.preventDefault();
  const serials = new FormData(event.target).getAll("serial");
  const answer = await fetch(`/api/connections/${$("home").value}/returns`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ serials }),
  });
  const result = await answer.json();
  $("message").textContent = answer.ok ? `Receipt ${result.no}: pay ${rupees(result.paid)}.` : result.error;
  await Promise.all([showHome(), showReceipts()]);
});

const homes = await read("/api/connections");
$("home").replaceChildren(...homes.map(({ consumerNo, name }) => new Option(`${consumerNo}  ${name}`, consumerNo)));
await Promise.all([showHome(), showReceipts()]);
