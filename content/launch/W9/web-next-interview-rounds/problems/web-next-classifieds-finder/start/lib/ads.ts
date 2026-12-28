export interface Ad {
  id: number;
  title: string;
  text: string;
  /** The slug of its ward. */
  ward: string;
  /** In rupees. 0 is free. */
  price: number;
  /** The day it came in, as "2027-01-05". No two ads have the same day. */
  date: string;
}

export const wards = [
  { slug: "ghat", name: "Ghat" },
  { slug: "station-road", name: "Station Road" },
  { slug: "mill-colony", name: "Mill Colony" },
  { slug: "old-bazaar", name: "Old Bazaar" },
  { slug: "tekdi", name: "Tekdi" },
];

const ads: Ad[] = [
  { id: 1, title: "Study table & chair", text: "Teak wood, one drawer.", ward: "ghat", price: 1800, date: "2027-01-12" },
  { id: 2, title: "Bat & ball set", text: "Used for one summer.", ward: "tekdi", price: 450, date: "2027-01-03" },
  { id: 3, title: "Bicycle for a child", text: "For six to nine years. Bell works.", ward: "station-road", price: 900, date: "2027-01-19" },
  { id: 4, title: "Tabla lessons", text: "Two evenings a week, near the clock house.", ward: "old-bazaar", price: 500, date: "2027-01-08" },
  { id: 5, title: "Cooker & two pans", text: "Five litres, new ring.", ward: "mill-colony", price: 900, date: "2027-01-21" },
  { id: 6, title: "Two helmets, 1+1 offer", text: "For scooter or bicycle.", ward: "station-road", price: 800, date: "2027-01-05" },
  { id: 7, title: "Boat paint, five litres", text: "Blue. The tin is not opened.", ward: "ghat", price: 650, date: "2027-01-22" },
  { id: 8, title: "Cot & mattress", text: "Single bed. You carry it down two floors.", ward: "station-road", price: 2500, date: "2027-01-10" },
  { id: 9, title: "साइकिल, 22 इंच", text: "नए टायर, ब्रेक ठीक हैं।", ward: "tekdi", price: 1500, date: "2027-01-16" },
  { id: 10, title: "Harmonium & cover", text: "Tuned last month.", ward: "old-bazaar", price: 3200, date: "2027-01-02" },
  { id: 11, title: "Tiffin, 50% off in January", text: "Two rotis, sabzi, dal and rice. For a month.", ward: "mill-colony", price: 1200, date: "2027-01-07" },
  { id: 12, title: "Table fan & stand", text: "Three speeds.", ward: "ghat", price: 700, date: "2027-01-18" },
  { id: 13, title: "Maths tuition, class 8", text: "Four students at most.", ward: "ghat", price: 600, date: "2027-01-01" },
  { id: 14, title: "Puppies for a good home", text: "Three, eight weeks old.", ward: "tekdi", price: 0, date: "2027-01-20" },
  { id: 15, title: "Ladies bicycle, red", text: "With basket and lock.", ward: "ghat", price: 1500, date: "2027-01-09" },
  { id: 16, title: "Sewing machine", text: "Runs by foot. Oiled every year.", ward: "mill-colony", price: 2800, date: "2027-01-15" },
  { id: 17, title: "Curtains & rods", text: "Green, for two windows.", ward: "tekdi", price: 600, date: "2027-01-23" },
  { id: 18, title: "Room for two students", text: "Own door, water all day.", ward: "ghat", price: 3500, date: "2027-01-06" },
  { id: 19, title: "Bicycle pump", text: "Steel, with a new hose.", ward: "old-bazaar", price: 150, date: "2027-01-14" },
  { id: 20, title: "School bag & bottle", text: "Never used, wrong colour for the school.", ward: "mill-colony", price: 250, date: "2027-01-11" },
  { id: 21, title: "Steel cupboard", text: "Two keys, one small dent.", ward: "station-road", price: 4200, date: "2027-01-04" },
  { id: 22, title: "Old radio, works", text: "Bring your own cells and try it.", ward: "old-bazaar", price: 350, date: "2027-01-17" },
  { id: 23, title: "Guavas from the garden", text: "By the kilo, picked in the morning.", ward: "tekdi", price: 40, date: "2027-01-13" },
];

/** All ads, in no special order. */
export async function getAds(): Promise<Ad[]> {
  return [...ads];
}
