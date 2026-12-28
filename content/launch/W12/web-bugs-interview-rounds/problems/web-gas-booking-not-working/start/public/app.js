const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

const typed = () => ({ consumerNo: $("consumerNo").value, phone: $("phone").value });

async function post(path, data) {
  $("message").textContent = "";
  const answer = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await answer.json();
  if (answer.ok) return result;
  $("message").textContent = result.error;
  return null;
}

function showBooking(booking) {
  $("book").hidden = booking !== null;
  $("booked").hidden = booking === null;
  if (booking === null) return;
  const cylinders = booking.cylinders === 1 ? "1 cylinder" : `${booking.cylinders} cylinders`;
  $("booking").textContent = `Booking ${booking.id}: ${cylinders}, ${rupees(booking.toPay)} to pay at the door.`;
  $("cancel").dataset.id = booking.id;
}

$("who").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("connection").hidden = true;
  const connection = await post("/api/connection", typed());
  if (!connection) return;
  $("name").textContent = connection.name;
  $("number").textContent = connection.consumerNo;
  $("size").textContent = `${connection.size}, ${rupees(connection.price)}`;
  $("round").textContent = connection.round;
  showBooking(connection.booking);
  $("connection").hidden = false;
});

$("who").addEventListener("input", () => {
  $("connection").hidden = true;
  $("message").textContent = "";
});

$("book").addEventListener("submit", async (event) => {
  event.preventDefault();
  const cylinders = Number(new FormData(event.target).get("cylinders"));
  const booking = await post("/api/bookings", { ...typed(), cylinders });
  if (booking) showBooking(booking);
});

$("cancel").addEventListener("click", async (event) => {
  const booking = await post(`/api/bookings/${event.target.dataset.id}/cancel`, typed());
  if (booking) showBooking(null);
});
