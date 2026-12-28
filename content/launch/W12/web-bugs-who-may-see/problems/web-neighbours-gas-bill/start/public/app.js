const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

async function ask(path, body) {
  const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  const answer = await fetch(path, options);
  const data = answer.status === 204 ? null : await answer.json();
  return { ok: answer.ok, data };
}

function line(name, value) {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = name;
  dd.textContent = value;
  return [dt, dd];
}

async function openBill(id) {
  const { ok, data } = await ask(`/api/bills/${encodeURIComponent(id)}`);
  $("bill-title").textContent = `Bill ${id}`;
  $("bill-says").textContent = ok ? "" : data.error;
  $("receipt").hidden = !ok || !data.paid;
  $("receipt").href = `/api/bills/${encodeURIComponent(id)}/receipt`;
  $("bill").replaceChildren(
    ...(ok
      ? [
          ...line("Name", data.name),
          ...line("Address", data.address),
          ...line("Month", data.month),
          ...line("Cylinders", data.cylinders),
          ...line("Amount", rupees(data.amount)),
          ...line("Paid", data.paid ? "Yes" : "Not yet"),
        ]
      : []),
  );
}

function row(bill, isStaff) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  const what = document.createElement("span");
  const sum = document.createElement("strong");
  const paid = document.createElement("span");
  link.href = `/?bill=${bill.id}`;
  what.textContent = isStaff ? `${bill.name}, ${bill.month}` : bill.month;
  sum.textContent = rupees(bill.amount);
  paid.textContent = bill.paid ? "Paid" : "Due";
  paid.className = bill.paid ? "tag paid" : "tag due";
  link.append(what, sum, paid);
  li.append(link);
  return li;
}

async function start() {
  const me = await ask("/api/me");
  $("door").hidden = me.ok;
  $("desk").hidden = !me.ok;
  $("who").hidden = !me.ok;
  if (!me.ok) return;

  const isStaff = me.data.role === "staff";
  $("who-name").textContent = me.data.name;
  $("list-title").textContent = isStaff ? "All bills" : "My bills";
  const { data: bills } = await ask("/api/bills");
  $("bills").replaceChildren(...bills.map((bill) => row(bill, isStaff)));

  const wanted = new URLSearchParams(location.search).get("bill") ?? bills[0]?.id;
  if (wanted) await openBill(wanted);
  else $("bill-says").textContent = "You have no bill yet.";
}

$("sign-in").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { ok, data } = await ask("/api/sign-in", Object.fromEntries(new FormData(form)));
  $("door-says").textContent = ok ? "" : data.error;
  if (!ok) return;
  form.reset();
  await start();
});

$("sign-out").addEventListener("click", async () => {
  await ask("/api/sign-out", {});
  location.href = "/";
});

start();
