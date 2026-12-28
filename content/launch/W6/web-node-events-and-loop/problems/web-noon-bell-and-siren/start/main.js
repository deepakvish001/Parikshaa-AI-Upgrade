import { readFile } from "node:fs";
import { handleSlips } from "./siren.js";

const print = (line) => console.log(line);

const desk = {
  // Sounds the siren. The promise is kept when the village has answered.
  siren(post) {
    print(`siren: ${post}`);
    return Promise.resolve()
      .then(() => {})
      .then(() => print(`answer: ${post}`));
  },
  diary: (count) => print(`diary: ${count}`),
};

// The clerk stamps the slips. Nothing else can run for these 5 ms.
function stamp() {
  const end = performance.now() + 5;
  while (performance.now() < end);
}

function readDay([file, ...rest]) {
  if (file === undefined) return;
  readFile(file, "utf8", (error, text) => {
    if (error) throw error;
    const slips = text
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line) => {
        const [post, level, red] = line.trim().split(" ");
        return { post, level: Number(level), red: Number(red) };
      });

    setTimeout(() => {
      print("bell");
      setTimeout(() => readDay(rest), 50);
    }, 0);

    // The slips are checked one after another, each a little later than the last.
    let work = Promise.resolve();
    for (const { post } of slips) {
      work = work.then(() => {}).then(() => print(`checked: ${post}`));
    }

    handleSlips(slips, desk);
    print("slips handed over");
    stamp();
  });
}

readDay(process.argv.slice(2));
