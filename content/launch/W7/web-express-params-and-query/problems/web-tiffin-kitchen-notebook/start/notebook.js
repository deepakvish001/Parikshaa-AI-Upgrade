// What Vandana, the head cook, has written down.
// The menu of each day on which the kitchen cooks.
export const menus = {
  monday: ["Batata bhaji", "Toor dal", "Rice", "Roti"],
  tuesday: ["Matki usal", "Kadhi", "Rice", "Roti"],
  wednesday: ["Bharli vangi", "Amti", "Rice", "Bhakri"],
  thursday: ["Palak paneer", "Moong dal", "Rice", "Roti"],
  friday: ["Pav bhaji", "Kanda", "Tak"],
};

// The notes. An object is a section, and holds sections and pages. A text is a page.
export const notes = {
  masala: {
    garam: {
      ratio: "4 parts coriander seed, 2 cumin, 1 clove, 1 cinnamon",
      roasting: "Low flame, 6 minutes. Clove goes in last.",
    },
    goda: { ratio: "5 parts coriander seed, 2 dry coconut, 2 sesame, 1 stone flower" },
  },
  portions: {
    rice: "120 g dry for one tiffin",
    "1/2 plate": "2 rotis, 60 g rice, the same bhaji",
  },
  gas: "Two cylinders at the back. Book a new one when the first is empty.",
};
