export interface Story {
  id: string;
  ward: string;
  title: string;
  lead: string;
  by: string;
  published: boolean;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurStories?: Story[] };
const stories = (shared.nadipurStories ??= [
  { id: "mela-lights", ward: "Old Bazaar", title: "The winter mela keeps its lights on", lead: "Stalls may stay open until eleven for three more nights.", by: "Irfan Shaikh", published: true },
  { id: "school-bus", ward: "Station Road", title: "A second school bus from Monday", lead: "It leaves the station at 7:20 and stops at the mill gate.", by: "Irfan Shaikh", published: false },
  { id: "water-tank", ward: "Tekdi", title: "The hill gets its water tank", lead: "Forty families will no longer carry water up the steps.", by: "Meera Joshi", published: false },
  { id: "boat-race", ward: "Ghat", title: "Nine boats enter the race", lead: "The oldest rower is seventy one, the youngest is his granddaughter.", by: "Meera Joshi", published: false },
]);

export async function readStories(): Promise<Story[]> {
  return stories.map((story) => ({ ...story }));
}

/** Marks a story as published. Gives the story, or null when there is none with this id. */
export async function markPublished(id: string): Promise<Story | null> {
  const story = stories.find((one) => one.id === id);
  if (!story) return null;
  story.published = true;
  return { ...story };
}
