// The warden's register: who lives here, and what they eat. It is finished. It lies in another house, so asking takes a moment.
import { setTimeout as moment } from "node:timers/promises";

const DIETS = {
  veg: ["riya", "kabir", "meera", "tara", "ishan", "neel"],
  egg: ["aman", "zoya", "dev", "farah"],
  jain: ["veer", "jinal"],
};

export const register = {
  /** What a student eats: "veg", "egg" or "jain". null for somebody who does not live here. */
  async dietOf(student) {
    await moment(20);
    return Object.keys(DIETS).find((diet) => DIETS[diet].includes(student)) ?? null;
  },
};
