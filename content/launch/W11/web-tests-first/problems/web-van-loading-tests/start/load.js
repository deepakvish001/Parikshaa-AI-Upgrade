const MOST_PARCELS = 5;
const MOST_KILOS = 100;

// parcels: [{ id: "P1", kilos: 40 }, { id: "P2", kilos: 12 }]
export function loadVan(parcels) {
  const goes = [];
  const waits = [];
  let kilos = 0;
  for (const parcel of parcels) {
    const fits = goes.length < MOST_PARCELS && kilos + parcel.kilos <= MOST_KILOS;
    if (fits) {
      goes.push(parcel.id);
      kilos += parcel.kilos;
    } else {
      waits.push(parcel.id);
    }
  }
  return { goes, waits };
}
