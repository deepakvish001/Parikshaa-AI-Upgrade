export const divisions = ["First", "Second", "Third", "Not passed", "Withheld"] as const;
export type Division = (typeof divisions)[number];

export interface Result {
  roll: number;
  name: string;
  /** Out of 100. */
  marks: number;
  division: Division;
}

const first = "Aditi Amaan Bhavna Chetan Dolly Eklavya Fatima Ganesh Hina Ishaan Jyoti Karan Lata Mehul Nikita Owais Pallavi Ravi Sneha Tejas Uma Varun Yusuf".split(" ");
const last = "Ansari Barua Chawla Dubey Ekka Gowda Hegde Jain Kaur Lobo Mondal Negi Oraon Pawar Rathod Saxena Tiwari Unni Verma".split(" ");

function divisionOf(marks: number): Division {
  if (marks >= 60) return "First";
  if (marks >= 45) return "Second";
  return marks >= 33 ? "Third" : "Not passed";
}

/** Everyone who sat the exam, by roll number: 2600001 to 2610000. */
export const results: readonly Result[] = Array.from({ length: 10_000 }, (_, i) => {
  const marks = 24 + ((i * 29 + Math.floor(i / 72) * 7) % 72);
  return { roll: 2_600_001 + i, name: `${first[i % first.length]!} ${last[(i * 7) % last.length]!}`, marks, division: divisionOf(marks) };
});
