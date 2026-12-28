// Newsroom file: it knows who gave us a tip. If it ever runs in a browser, it marks the page.
if (typeof document !== "undefined") document.documentElement.dataset.newsroom = "open";

export interface Story {
  id: number;
  title: string;
  ward: string;
  /** When it came in today, such as "06:40". */
  time: string;
  /** Written the way setText() reads it. */
  text: string;
  tip?: {
    /** How the paper names the person in public. */
    credit: string;
    /** For the desk alone. We promised it. */
    phone: string;
  };
}

export const wards = ["Ghat", "Station Road", "Mill Colony", "Old Bazaar", "Tekdi"];

const stories: Story[] = [
  { id: 7, title: "Ferry engine fails in midstream", ward: "Ghat", time: "08:50", text: "The first ferry stopped with *31 people* on board. A fishing boat pulled it to the steps in twenty minutes.\n\nNobody was hurt. Two smaller boats carry people until the engine is mended.", tip: { credit: "Harish, boatman", phone: "+91 90000 10117" } },
  { id: 6, title: "New clock for the clock house", ward: "Old Bazaar", time: "08:15", text: "The old clock showed *ten past four* for nine years. The new one came by train last night.\n\nIt runs from Sunday.", tip: { credit: "a shopkeeper", phone: "+91 90000 20226" } },
  { id: 5, title: "Platform 2 closed until noon", ward: "Station Road", time: "07:40", text: "All trains stop at *platform 1* this morning. Workers are laying new tiles.\n\nThe foot bridge stays open." },
  { id: 4, title: "Mill ground gets its lights back", ward: "Mill Colony", time: "07:20", text: "Six lamps were mended yesterday. The kabaddi teams can train *until nine* again.", tip: { credit: "a player's mother", phone: "+91 90000 30335" } },
  { id: 3, title: "River falls below the lower steps", ward: "Ghat", time: "06:40", text: "The water stands at *2.4 metres* and is falling. The lower steps can be used from today.\n\nThey are still slippery." },
  { id: 2, title: "Night bus stops at the hospital", ward: "Station Road", time: "06:10", text: "The bus at *11.20 pm* now goes round by the hospital gate. It costs no more.", tip: { credit: "Nurse Shalini", phone: "+91 90000 40444" } },
  { id: 1, title: "Two hundred saplings for the canal", ward: "Mill Colony", time: "05:55", text: "The school planted neem and jamun along the canal. *Each class* waters its own row." },
];

/** Today's stories, the newest first. */
export async function getStories(): Promise<Story[]> {
  return structuredClone(stories);
}
