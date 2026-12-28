import { START, total, type Order, type Spice } from "./order";
import { createStore } from "./store";

const byId = (id: string) => document.getElementById(id)!;
const select = (id: string) => document.querySelector<HTMLSelectElement>(`#${id}`)!;
const box = (id: string) => document.querySelector<HTMLInputElement>(`#${id}`)!;
const spices: readonly Spice[] = ["mild", "medium", "hot"];

const store = createStore(START);

// The kitchen screen: listens only while it is on.
function drawKitchen(order: Order): void {
  const sweet = order.sweet ? ", with a sweet" : "";
  byId("kitchen").textContent = `${order.tiffins} × ${order.rotis} rotis, ${order.spice}${sweet}`;
}
drawKitchen(store.read());
let stopKitchen = store.listen(drawKitchen);
box("power").addEventListener("change", (event) => {
  stopKitchen();
  if (box("power").checked) {
    drawKitchen(store.read());
    stopKitchen = store.listen(drawKitchen);
  }
});

// The hint: wants to hear of the first change only, and then stops.
const stopHint = store.listen(() => {
  byId("hint").textContent = "Your changes are kept.";
  stopHint();
});

// The delivery rule: it hears of a change and makes one itself.
store.listen((order) => store.change({ delivery: order.tiffins >= 4 ? 0 : 30 }));

// The bill: counts how often it was told.
let told = 0;
function drawBill(order: Order): void {
  byId("delivery").textContent = order.delivery === 0 ? "Free delivery" : `Delivery ₹${order.delivery}`;
  byId("total").textContent = `₹${total(order)}`;
  byId("count").textContent = `Told ${told} times`;
}
store.listen((order) => {
  told += 1;
  drawBill(order);
});

// The form.
function drawForm(order: Order): void {
  select("tiffins").value = String(order.tiffins);
  select("rotis").value = String(order.rotis);
  select("spice").value = order.spice;
  box("sweet").checked = order.sweet;
}
select("tiffins").addEventListener("change", () => store.change({ tiffins: Number(select("tiffins").value) }));
select("rotis").addEventListener("change", () => store.change({ rotis: Number(select("rotis").value) }));
select("spice").addEventListener("change", () => store.change({ spice: spices.find((one) => one === select("spice").value) ?? "medium" }));
box("sweet").addEventListener("change", () => store.change({ sweet: box("sweet").checked }));
byId("usual").addEventListener("click", () => store.change({ rotis: 4, spice: "medium", sweet: false }));
byId("again").addEventListener("click", () => store.change(START));
store.listen(drawForm);

drawBill(store.read());
