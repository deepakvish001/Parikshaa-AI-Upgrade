// The server room in Hubballi and its nights. `running`: the version that runs at the start. `store`: the images that
// are kept. `sick`: versions that start and never get ready. `unbuilt`: commits whose image cannot be built.
// Two events in one [ ] come at the same moment.
export const nights = {
  good: {
    running: "3c9e0a7",
    store: ["1f7b3d2", "3c9e0a7"],
    events: [{ push: "8d2f6b1" }],
  },
  bad: {
    running: "3c9e0a7",
    store: ["1f7b3d2", "3c9e0a7"],
    sick: ["8d2f6b1"],
    events: [{ push: "8d2f6b1" }],
  },
  back: {
    running: "3c9e0a7",
    store: ["1f7b3d2", "3c9e0a7"],
    events: [{ byHand: "1f7b3d2" }],
  },
  busy: {
    running: "3c9e0a7",
    store: ["1f7b3d2", "3c9e0a7"],
    sick: ["8d2f6b1"],
    events: [[{ push: "8d2f6b1" }, { push: "a40c5e9" }]],
  },
};
