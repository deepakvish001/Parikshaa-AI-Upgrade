const boats = [
  { name: "Ganga Lehar", time: "6:15 am", seats: 12, fare: 40 },
  { name: "Moti Rani", time: "6:40 am", seats: 3, fare: 55 },
  { name: "Jal Pari", time: "7:05 am", seats: 0, fare: 35 }
];

// The boat that is at the ghat now. The fare is for one person.
export let boat = boats[0];

export function nextBoat() {
  boat = boats[(boats.indexOf(boat) + 1) % boats.length];
}
