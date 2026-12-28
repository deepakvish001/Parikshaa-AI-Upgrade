// The register of the meet. It answers what it is asked and complains about nothing.
const events = [
  { id: "shot-put-boys", name: "Shot put, boys under 17", ground: "Karnatak College ground" },
  { id: "long-jump-girls", name: "Long jump, girls under 17", ground: "Karnatak College ground" },
  { id: "relay-mixed", name: "4 x 100 m relay, mixed", ground: "Railway stadium" },
  { id: "javelin-girls", name: "Javelin, girls under 19", ground: "Railway stadium" },
];

const athletes = [
  { bib: 41, eventId: "shot-put-boys", name: "Basavaraj Hosamani", school: "Government High School, Kalghatgi" },
  { bib: 42, eventId: "long-jump-girls", name: "Fatima Mulla", school: "Anjuman Girls School, Hubballi" },
  { bib: 45, eventId: "shot-put-boys", name: "Joel D'Souza", school: "St Paul's School, Dharwad" },
  { bib: 48, eventId: "relay-mixed", name: "Sahana Kulkarni", school: "KE Board School, Dharwad" },
];

let lastBib = 56;

export function allEvents() {
  return events;
}

// The event, or undefined.
export function findEvent(id) {
  return events.find((event) => event.id === id);
}

// The athletes entered in an event: a list, with nobody in it when nothing is found.
export function athletesOf(eventId) {
  return athletes.filter((athlete) => athlete.eventId === eventId);
}

// The athlete who wears this bib (a number) in any event, or undefined.
export function findAthlete(bib) {
  return athletes.find((athlete) => athlete.bib === bib);
}

// Writes down one more athlete, gives the next bib, and returns the athlete.
export function addAthlete(eventId, { name, school }) {
  lastBib += 1;
  const athlete = { bib: lastBib, eventId, name, school };
  athletes.push(athlete);
  return athlete;
}
