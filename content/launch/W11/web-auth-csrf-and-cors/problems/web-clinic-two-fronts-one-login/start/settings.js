// FRONTS is one line of settings: "https://one.example,https://two.example"
export const FRONTS = process.env.FRONTS.split(",").map((origin) => origin.trim());
