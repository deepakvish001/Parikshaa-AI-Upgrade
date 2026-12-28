const form = document.querySelector("#search");
const room = document.querySelector("#room");
const find = document.querySelector("#find");
const statusLine = document.querySelector("#status");
const again = document.querySelector("#again");

let askedFor = "";

async function ask(roomNo) {
  askedFor = roomNo;
  statusLine.textContent = `Looking for room ${roomNo}…`;
  find.disabled = true;
  again.hidden = true;

  try {
    const parcel = await findParcel(roomNo);
    statusLine.textContent = parcel === null
      ? `No parcel for room ${roomNo}`
      : `Room ${roomNo}: a parcel from ${parcel.from} is on shelf ${parcel.shelf}`;
  } catch {
    statusLine.textContent = `The gate did not answer for room ${roomNo}`;
    again.hidden = false;
  } finally {
    find.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  ask(room.value.trim());
});

again.addEventListener("click", () => ask(askedFor));
