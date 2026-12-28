const evenings = {
  wedding: { name: "wedding", date: "Friday, 12 December", time: "Baraat at 7 pm", hall: "Shanti Garden", town: "Station Road, Ujjain" },
  reception: { name: "reception", date: "Sunday, 14 December", time: "Dinner from 8 pm", hall: "Kshipra Hall", town: "Ghat Road, Ujjain" },
};

// The evening on the card now. The two buttons change it.
export let evening = evenings.wedding;

export function choose(name) {
  evening = evenings[name];
}
