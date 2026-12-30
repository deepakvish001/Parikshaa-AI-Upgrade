// Two made-up models. They are finished: the same question always gets the same answer. No key, no internet.
import { setTimeout as moment } from "node:timers/promises";

/** For the checks: every call that reached a model. */
export const calls = [];

const ANSWERS = [
  [/poster/i, "Use one large photo, the date, the place, and no more than twelve words.", "One photo, few words."],
  [/slogan/i, "Seven sips, one summer: come thirsty.", "Come thirsty."],
  [/email|letter/i, "Dear sir, we ask for the hall on Friday from four to six. Thank you.", "Please give us the hall on Friday."],
];

const words = (text) => text.split(/\s+/).filter((word) => word !== "").length;

/** How many tokens a question has. Here each word is one. */
export const tokensOf = words;

let eclipses = 0;

const model = (name, price, most) => ({
  price, // paise for one token
  most, // the longest answer it ever gives, in tokens
  // Resolves to { text, tokens }: `tokens` is all that is charged, the question and the answer with it.
  ask: async (question) => {
    calls.push({ model: name, question });
    await moment(40);
    if (/storm/i.test(question) || (/eclipse/i.test(question) && ++eclipses === 1)) throw new Error("the model is overloaded");
    const [, long, short] = ANSWERS.find(([about]) => about.test(question)) ?? ["", "I would ask a person who was there last year.", "Ask a person."];
    const text = name === "large" ? long : short;
    // The model adds a few tokens of its own to every call. Only it knows how many.
    return { text, tokens: words(question) + words(text) + 3 };
  },
});

export const models = { large: model("large", 5, 40), small: model("small", 1, 20) };
