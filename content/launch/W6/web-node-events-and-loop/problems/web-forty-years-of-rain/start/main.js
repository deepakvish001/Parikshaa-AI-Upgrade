import { openArchive } from "./archive.js";
import { sealMonths, wettestRun } from "./rain.js";
import { openSealRoom } from "./seal-room.js";

const print = (line) => console.log(line);
const [mode, ...numbers] = process.argv.slice(2);
const [first, second] = numbers.map(Number);
const tell = (days, run) =>
  print(run === null ? `${days} days: no such run` : `${days} days: ${run.total} mm from day ${run.from}`);

// run 3 10: one search for each number, all at once, each in an archive of its own
if (mode === "run") {
  const searches = numbers.map(async (word) => {
    const archive = openArchive();
    const run = await wettestRun(archive, Number(word));
    return { days: word, run, longest: archive.longest };
  });
  for (const { days, run, longest } of await Promise.all(searches)) {
    tell(days, run);
    print(longest <= 1000 ? "the loop was free" : `the loop stood still for ${longest} readings`);
  }
}

// stop 30 3000: the search for 30 days is called off once 3000 readings are given
if (mode === "stop") {
  const keeper = new AbortController();
  let before = 0;
  const callOff = () => {
    before = archive.given;
    keeper.abort(new Error("the keeper called it off"));
  };
  const archive = openArchive(() => {
    if (!keeper.signal.aborted && archive.given >= second) callOff();
  });
  if (second === 0) callOff();
  try {
    tell(first, await wettestRun(archive, first, keeper.signal));
  } catch (error) {
    print(error === keeper.signal.reason ? `stopped: ${error.message}` : `another error: ${error.message}`);
    print(`readings after the stop: ${archive.given - before}`);
  }
}

// seal 12: twelve months' pages; every fifth is long and takes far more time
if (mode === "seal") {
  const pages = Array.from({ length: first }, (_, i) => ({ month: i + 1, long: i % 5 === 0 }));
  const room = openSealRoom(first);
  for (const answer of await sealMonths(pages, room.seal)) print(answer);
  print(`most at once: ${room.most}`);
  print(`a hand stood idle: ${room.idle ? "yes" : "no"}`);
}
