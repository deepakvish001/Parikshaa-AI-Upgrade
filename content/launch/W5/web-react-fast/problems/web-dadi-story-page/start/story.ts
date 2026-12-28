export interface Part {
  id: string;
  text: string;
  /** A hard word that stands once in the text. */
  word: string;
  meaning: string;
}

export const title = "The lamp in the last house";

export const story: readonly Part[] = [
  {
    id: "evening",
    text: "Kamla Bai lived in the last house below the hill. Every evening she lit one small clay lamp and put it on the sill.",
    word: "sill",
    meaning: "the flat shelf under a window",
  },
  {
    id: "wind",
    text: "One night a gale came down from the hill. It blew out every other lamp in the village.",
    word: "gale",
    meaning: "a very strong wind",
  },
  {
    id: "boy",
    text: "A boy knocked at her door. “Dadi, our house is dark and my sister is afraid. May I borrow your lamp?”",
    word: "borrow",
    meaning: "take now and give back later",
  },
  {
    id: "flame",
    text: "Kamla Bai did not give him the lamp. She held a dry twig to its flame and put it in his hand.",
    word: "twig",
    meaning: "a thin little stick of a tree",
  },
  {
    id: "palm",
    text: "“Keep your palm around it,” she said. “And when your lamp burns, go and light your neighbour’s.”",
    word: "neighbour",
    meaning: "a person who lives next door",
  },
  {
    id: "lane",
    text: "From door to door went the light. Soon the whole lane glimmered like a string of beads.",
    word: "glimmered",
    meaning: "shone softly",
  },
  {
    id: "morning",
    text: "At dawn the boy came back. “Dadi, your lamp lit thirty houses. Is it not dimmer now?”",
    word: "dimmer",
    meaning: "less bright",
  },
  {
    id: "end",
    text: "She turned it to him, and the flame stood as tall as before. “A lamp loses nothing,” she said, “when it kindles another.”",
    word: "kindles",
    meaning: "sets alight",
  },
];
