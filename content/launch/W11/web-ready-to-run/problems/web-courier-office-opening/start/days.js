// The days that opening.js can play. A step that begins with `begin` does not wait for its answer.
const settings = { STORE_URL: "store://clerk:monsoon-umbrella@shelf.ratnagiri" };

export const days = {
  monday: {
    settings,
    steps: ["GET /ready", "POST /vans/3/call", "begin GET /parcels?phone=90000%2000417", "SIGTERM"],
  },
  "bad-radio": {
    settings,
    steps: ["begin GET /parcels?phone=90000%2000652", "POST /vans/9/call"],
  },
  "bad-settings": {
    settings: { STORE_URL: "https://clerk:monsoon-umbrella@shelf.ratnagiri", STOP_LIMIT_MS: "soon" },
    steps: [],
  },
};
