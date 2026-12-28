export interface Story {
  id: string;
  ward: string;
  title: string;
  lead: string;
  text: string;
}

export const stories: Story[] = [
  {
    id: "104",
    ward: "Ghat",
    title: "The ferry runs again from Monday",
    lead: "After eleven weeks of repair the evening ferry is back on the river.",
    text: "The first boat leaves the Ghat at 6:30 in the morning, the last one at 9 at night. A ticket costs ₹10, and cycles go free for the first month.",
  },
  {
    id: "117",
    ward: "Mill Colony",
    title: "Reading room stays open till ten",
    lead: "Students asked for it, and 340 of them signed.",
    text: "From this week the reading room in Mill Colony closes at 10 at night on every day but Sunday. Two more lamps and forty chairs have come from the old mill office.",
  },
  {
    id: "131",
    ward: "Old Bazaar",
    title: "New drains before the rains",
    lead: "Work in the narrow lanes begins on the first of the month.",
    text: "Lanes 3 to 7 of the Old Bazaar will be closed to carts for nine days. Shops stay open, and the ward office has put up boards that show the way round.",
  },
];

export function findStory(id: string): Story | undefined {
  return stories.find((story) => story.id === id);
}
