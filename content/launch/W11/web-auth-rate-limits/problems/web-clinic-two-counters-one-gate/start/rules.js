// How many requests a caller may make in one minute of the clock, and who counts as one caller.
export const RULES = {
  login: { name: "login", limit: 5, by: "address" },
  slots: { name: "slots", limit: 10, by: "person or address" }, // the person if signed in, else the address
  bookings: { name: "bookings", limit: 3, by: "person" },
};
