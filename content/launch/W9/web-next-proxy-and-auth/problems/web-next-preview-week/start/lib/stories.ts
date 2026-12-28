export interface Story {
  id: string;
  ward: string;
  title: string;
  lead: string;
  text: string;
}

export const stories: Story[] = [
  {
    id: "kabaddi-final",
    ward: "Station Road",
    title: "Station Road takes the kabaddi cup",
    lead: "A last raid with nine seconds left decided the final, 31 to 29.",
    text: "Nearly two thousand people stood around the mat on Sunday evening. The cup goes to Station Road for the first time in fourteen years.",
  },
  {
    id: "second-bridge-coming-soon",
    ward: "Ghat",
    title: "Second bridge coming soon, says the ward",
    lead: "The pillars stand. Only the road on top is left to lay.",
    text: "Carts and cycles may use the new bridge from March. Until then the ferry carries on, with one more boat in the morning.",
  },
  {
    id: "seed-day",
    ward: "Tekdi",
    title: "Seed day on the hill",
    lead: "Forty families bring seeds from home and take others back.",
    text: "Bring what you have saved, in paper bags with the name written on them. Tea is served from eight in the morning.",
  },
];

export function findStory(id: string): Story | undefined {
  return stories.find((story) => story.id === id);
}
