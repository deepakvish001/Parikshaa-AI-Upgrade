// What the society got when it registered its app with Town ID. A real page and redirectUri are whole https addresses.
export const town = {
  page: "/town/authorize",
  clientId: "society-app",
  clientSecret: process.env.TOWN_SECRET,
  redirectUri: "/signin/back",
};
