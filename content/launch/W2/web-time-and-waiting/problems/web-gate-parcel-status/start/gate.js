// The register at the gate, pretended. Read only. An answer takes 1.5 seconds.
const PARCELS = new Map([
  ["214", { from: "Kanpur", shelf: "C" }],
  ["131", { from: "Madurai", shelf: "A" }],
  ["305", { from: "Shimla", shelf: "F" }],
]);
const asked = new Map();

// Gives a promise. It resolves to { from, shelf }, or to null when there is no parcel for the room.
// When the register does not open, it rejects with an Error.
function findParcel(roomNo) {
  const times = (asked.get(roomNo) ?? 0) + 1;
  asked.set(roomNo, times);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (roomNo === "420" || (roomNo === "305" && times === 1)) reject(new Error("The register does not open"));
      else resolve(PARCELS.get(roomNo) ?? null);
    }, 1500);
  });
}
