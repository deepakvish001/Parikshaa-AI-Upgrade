import { createInterface } from "node:readline/promises";

// No output here: the questions are written to standard error by hand.
const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();

function noCard(reason) {
  console.error(reason);
  process.exit(1);
}

async function ask(question) {
  process.stderr.write(question);
  const { value, done } = await lines.next();
  if (done) {
    console.error("\nThe answers ended too early, so there is no card.");
    process.exit();
  }
  return value.trim();
}

async function askUntil(question, isRight, complaint) {
  let answer = await ask(question);
  while (!isRight(answer)) {
    console.error(complaint);
    answer = await ask(question);
  }
  return answer;
}

const isFilled = (text) => text !== "";
const isPhone = (text) => /^\d{10}$/.test(text);

const name = await askUntil("Name: ", isFilled, "A card needs a name.");
const village = await askUntil("Village: ", isFilled, "A card needs a village.");
const phone = await askUntil("Phone: ", isPhone, "A phone number has ten digits.");
const answer = await ask("Print the card? (y/n) ");
rl.close();
if (answer.toLowerCase() !== "y") noCard("No card printed.");

console.log("MEMBER CARD");
console.log(`${name}, ${village}`);
console.log(`Phone ${phone.slice(0, 5)} ${phone.slice(5)}`);
