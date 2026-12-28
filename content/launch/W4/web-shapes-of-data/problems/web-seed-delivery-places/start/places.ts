/** A farm that has ordered seed. */
export type Farm = {
  farmer: string;
  place: { village: string; pin: string };
};

/** A shop that sells our seed. The driver also gets a landmark. */
export type Shop = {
  title: string;
  place: { village: string; pin: string; landmark: string };
};

type Round = { farms: Farm[]; shops: Shop[] };

export const monday: Round = {
  farms: [
    { farmer: "Ramdayal Uikey", place: { village: "Kesla", pin: "461111" } },
    { farmer: "Savitri Malviya", place: { village: "Sohagpur", pin: "461771" } },
    { farmer: "Iqbal Khan", place: { village: "Pipariya", pin: "461775" } },
  ],
  shops: [
    { title: "Kisan Beej Bhandar", place: { village: "Kesla", pin: "461111", landmark: "opposite the bus stand" } },
    { title: "Hariyali Traders", place: { village: "Pipariya", pin: "461775", landmark: "beside the grain market" } },
  ],
};

export const thursday: Round = {
  farms: [
    { farmer: "Leela Kirar", place: { village: "Rampur", pin: "461223" } },
    { farmer: "Joseph Minj", place: { village: "Rampur", pin: "461668" } },
    { farmer: "Gopal Raghuvanshi", place: { village: "Umardha", pin: "461990" } },
  ],
  shops: [
    { title: "Annapurna Seeds", place: { village: "Rampur", pin: "461668", landmark: "near the water tank" } },
    { title: "Patel Agro", place: { village: "Bankhedi", pin: "461990", landmark: "behind the post office" } },
  ],
};

export const sunday: Round = { farms: [], shops: [] };
