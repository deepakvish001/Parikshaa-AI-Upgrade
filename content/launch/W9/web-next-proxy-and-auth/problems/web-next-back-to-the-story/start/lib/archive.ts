export interface OldStory {
  date: string;
  title: string;
  lead: string;
}

const PAGE_SIZE = 2;

const wards: Record<string, { name: string; years: Record<string, OldStory[]> }> = {
  ghat: {
    name: "Ghat",
    years: {
      "1998": [
        { date: "4 June", title: "New steps for the bathing ghat", lead: "Forty masons work by lamp light so that the steps are ready before the rain." },
        { date: "19 July", title: "The river comes up to the tea stall", lead: "Boatmen carry the stall, the stove and the owner to higher ground." },
        { date: "2 August", title: "Eleven days without a ferry", lead: "The post crosses the river in a milk can on a rope." },
        { date: "15 August", title: "The first ferry after the flood", lead: "The band plays on the bank, and nobody asks for a ticket." },
      ],
      "2004": [
        { date: "12 January", title: "A lamp for every boat", lead: "The boatmen's club buys sixty lamps with the money from its fair." },
        { date: "30 March", title: "Who painted the old pillar blue?", lead: "The whole ward has an idea, and no two ideas are the same." },
      ],
    },
  },
  tekdi: {
    name: "Tekdi",
    years: {
      "1998": [{ date: "9 July", title: "The school on the hill takes in the river wards", lead: "Three hundred people sleep in nine classrooms." }],
      "2004": [
        { date: "8 February", title: "A telescope for the hill", lead: "On clear nights the watchman lets anyone look who brings a chair." },
        { date: "21 October", title: "Kites over the water tank", lead: "The judges give the prize to a kite made of old copies of this paper." },
      ],
    },
  },
};

/** One page of a ward's old stories, or null for a ward we do not know. */
export async function readArchive(ward: string, year: string, page: number) {
  if (!Object.hasOwn(wards, ward)) return null;
  const { name, years } = wards[ward];
  const stories = Object.hasOwn(years, year) ? years[year] : [];
  const pages = Math.max(1, Math.ceil(stories.length / PAGE_SIZE));
  return { name, pages, stories: stories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}
