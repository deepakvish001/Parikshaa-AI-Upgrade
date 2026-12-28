/** The three sweets that the mess can make. */
export type Sweet = "kheer" | "jalebi" | "halwa";

type Week = {
  slips: string[];
  sweet: Sweet;
  plates: number;
};

// Everyone may write any dish, in their own hand.
export const first: Week = {
  slips: ["Chole", "Rajma", "pav bhaji", "rajma ", "chole", "RAJMA", " Rajma", "Pav Bhaji"],
  sweet: "halwa",
  plates: 60,
};

export const second: Week = {
  slips: ["Kadhi", "idli sambar", "chole", "", "CHOLE", " kadhi ", "Veg biryani"],
  sweet: "kheer",
  plates: 45,
};

export const holidays: Week = {
  slips: ["", "   "],
  sweet: "jalebi",
  plates: 8,
};
