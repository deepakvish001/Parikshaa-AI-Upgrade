// The timetables, in the newest form (2026-03-01). You cannot change this file.
// They are read once, when the server starts, and stay in memory.
const timetables = {
  "12A": {
    route: "12A",
    stops: [
      { code: "RKB", name: "Rankala Bus Stand" },
      { code: "MHL", name: "Mahalaxmi Temple" },
      { code: "SHU", name: "Shahupuri" },
    ],
    trips: [
      { leaves: "06:15", lowFloor: true },
      { leaves: "07:40", lowFloor: false },
    ],
  },
  "7": {
    route: "7",
    stops: [
      { code: "STN", name: "Railway Station" },
      { code: "UNI", name: "Shivaji University" },
    ],
    trips: [
      { leaves: "08:05", lowFloor: false },
      { leaves: "12:30", lowFloor: true },
      { leaves: "18:20", lowFloor: true },
    ],
  },
};

// The timetable of a route, or undefined.
export const getTimetable = (route) => (Object.hasOwn(timetables, route) ? timetables[route] : undefined);
