export interface StoryText {
  kicker: string;
  title: string;
  caption: string;
  first: string;
  quote: string;
  second: string;
  /** Shown after Read on. */
  rest: string;
}

export const bridge: StoryText = {
  kicker: "Town",
  title: "The footbridge opens before the rains",
  caption: "The new footbridge, seen from the ferry steps.",
  first: "From Monday nobody has to wait for the ferry to reach the weekly market. The footbridge is ready, two weeks before the river rises.",
  quote: "My walk to school was an hour. Now it is twelve minutes.",
  second: "Eighty people from both banks worked on it through the winter. The planks come from the old grain store.",
  rest: "Bicycles may cross too, but must be pushed. The ferry goes on for goods and for cattle, in the morning and in the evening.",
};

export const library: StoryText = {
  kicker: "Reading",
  title: "The library stays open until nine",
  caption: "Open every day but Thursday.",
  first: "Many asked for a quiet place after work. The library now closes at nine, and the lamps in the reading room are new.",
  quote: "",
  second: "Volunteers sit at the desk in the evening. Who wants to help can leave their name there.",
  rest: "",
};
