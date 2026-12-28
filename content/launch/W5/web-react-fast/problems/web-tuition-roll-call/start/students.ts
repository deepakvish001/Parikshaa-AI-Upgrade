export type Mark = "present" | "late" | "absent";

export interface Student {
  id: string;
  roll: number;
  name: string;
}

const names = [
  "Aarti Kale", "Bilal Shaikh", "Chetan More", "Deepa Nair", "Esha Kulkarni", "Farhan Khan",
  "Gauri Patil", "Harsh Jadhav", "Isha Rane", "Jatin Shah", "Kabir Sen", "Lata Gaikwad",
  "Mohit Yadav", "Neha Pawar", "Omkar Joshi", "Pooja Rao", "Qasim Ansari", "Riya Bhosale",
  "Sahil Mane", "Tanvi Desai", "Uday Shinde", "Varsha Iyer", "Yash Thorat", "Zoya Mirza",
];

export const students: readonly Student[] = names.map((name, index) => ({ id: `s${index + 1}`, roll: index + 1, name }));

/** Reads the last five classes of a student from the old register. */
export function lastFive(roll: number): Mark[] {
  return [0, 1, 2, 3, 4].map((day) => {
    if ((roll * 7 + day * 5) % 11 === 0) return "absent";
    return (roll * 3 + day * 4) % 13 === 0 ? "late" : "present";
  });
}
