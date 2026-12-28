// What the printer answers for each page, ring by ring.
export const answers = {
  "menu.txt": [{ sheets: 2 }],
  "notice.txt": [{ busy: "busy, 2 jobs waiting" }, { sheets: 4 }],
  "rooms.txt": [
    { busy: "busy, 9 jobs waiting" },
    { busy: "busy, 8 jobs waiting" },
    { busy: "busy, 7 jobs waiting" },
    { sheets: 12 },
  ],
  "fees.txt": [{ fault: "no paper" }, { sheets: 3 }],
};
