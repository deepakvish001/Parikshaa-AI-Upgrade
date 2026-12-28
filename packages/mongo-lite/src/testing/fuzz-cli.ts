import { writeFileSync } from "node:fs";
import { BSON } from "mongodb";
import { fuzz } from "./fuzz.js";

const [seed = "1", rounds = "20", kind, out] = process.argv.slice(2);
const r = await fuzz(process.env["MONGO_REAL_URL"]!, Number(seed), Number(rounds), kind || undefined);
console.log(JSON.stringify({ seed, ran: r.ran, answers: r.differences.filter((d) => d.how === "answer").length, refused: r.differences.filter((d) => d.how === "refused").length, words: r.differences.filter((d) => d.how === "words").length }));
if (out) writeFileSync(out, BSON.EJSON.stringify(r.differences));
