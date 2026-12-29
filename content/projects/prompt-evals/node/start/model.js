// A made-up model for the help desk of a college. It is finished: the same prompt and input always get the same answer. No key, no internet.
import { setTimeout as moment } from "node:timers/promises";

/** For the checks: the most calls at one time, and the input of every call that began and of every call that ended. */
export const seen = { most: 0, began: [], ended: [] };

// What it knows: in one word, in a sentence, as JSON. The prompt decides which of them it says.
const FACTS = {
  "Which city is the campus in?": ["Jaipur", "The campus is in Jaipur, near the old bus stand.", '{"city": "Jaipur", "pin": 302001}'],
  "What is the hostel fee?": ["42500", "For 2 terms of 5 months each the hostel fee is 42,500 rupees.", '{"fee": 42500, "mess": true}'],
  "When does the library close?": ["20:30", "The library closes at 20:30, and on Sunday it stays shut.", 'Here you are: {"closes": "20:30"}'],
  "How cold is the hill camp at night?": ["-4.5", "In December it is about -4.5 degrees.", '{"degrees": -4.5}'],
  "Is there a gym?": ["  yes\n", "Yes, there is a gym on floor 1.", '{"gym": true, "floor": 1}'],
  "What is the exam fee?": ["1200", "The exam fee is 1,200 rupees.", '{"fee": 1200}'],
  "Tell me the whole history": ["long", "It is a long story.", '{"story": "long"}'],
};
const styleOf = (prompt) => (/one word/i.test(prompt) ? 0 : /json/i.test(prompt) ? 2 : 1);

let now = 0;
let examFee = 0;

export async function model(prompt, input) {
  seen.began.push(input);
  seen.most = Math.max(seen.most, ++now);
  try {
    await moment(input === "Tell me the whole history" ? 250 : 20);
    // The office that knows the exam fee is busy at first. Nobody has ever reached the warden.
    if (/warden/.test(input) || (input === "What is the exam fee?" && ++examFee < 3)) throw new Error("the model did not answer");
    const room = /^Where is room (\d+)\?$/.exec(input)?.[1];
    if (room !== undefined) return [`Floor ${room[0]}`, `Room ${room} is on floor ${room[0]}.`, `{"floor": ${room[0]}}`][styleOf(prompt)];
    return (FACTS[input] ?? ["unknown", "I do not know.", "{}"])[styleOf(prompt)];
  } finally {
    now -= 1;
    seen.ended.push(input);
  }
}
