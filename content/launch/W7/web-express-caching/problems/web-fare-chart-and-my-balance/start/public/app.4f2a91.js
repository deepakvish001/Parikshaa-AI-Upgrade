const rows = await (await fetch("/fares")).json();
for (const { upToKm, fare } of rows) {
  const li = document.createElement("li");
  li.textContent = `Up to ${upToKm} km: ₹${fare}`;
  document.querySelector("#fares").append(li);
}
