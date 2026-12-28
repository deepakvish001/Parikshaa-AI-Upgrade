import { remember, statusLine, type Question, type Status } from "./enquiry";
import { asked, noticeOfTheDay, runningStatus, seatsLeft } from "./server";

const find = (id: string) => document.getElementById(id)!;
const train = document.querySelector<HTMLSelectElement>("#train")!;
const day = document.querySelector<HTMLSelectElement>("#day")!;
const coach = document.querySelector<HTMLInputElement>("#coach")!;

const askStatus = remember(runningStatus);
const askSeats = remember(seatsLeft);
const askNotice = remember(noticeOfTheDay);

function showAsked(): void {
  find("asked").textContent = `status ${asked.status}, seats ${asked.seats}, notice ${asked.notice}`;
}

const latest = new Map<string, number>();

/** Writes the answer when it comes, unless the same place has been given a newer question. */
async function answerIn(id: string, line: () => Promise<string>): Promise<void> {
  const turn = (latest.get(id) ?? 0) + 1;
  latest.set(id, turn);
  find(id).textContent = "Asking…";
  let text: string;
  try {
    text = await line();
  } catch {
    text = "No answer. Please ask again.";
  }
  if (latest.get(id) === turn) find(id).textContent = text;
  showAsked();
}

/** Each board asks for itself, both at the same moment. */
function showStatus(): void {
  const question: Question = [train.value, day.value === "today" ? "today" : "tomorrow"];
  const line = async () => {
    const status: Status = await askStatus(...question);
    return statusLine(question, status);
  };
  void answerIn("hall", line);
  void answerIn("gate", line);
}

function showSeats(): void {
  const [number, place] = [train.value, coach.valueAsNumber];
  void answerIn("seats", async () => `${number}, coach ${place}: ${(await askSeats(number, place)).toFixed(0)} seats left`);
}

find("ask-status").addEventListener("click", showStatus);
find("ask-seats").addEventListener("click", showSeats);
find("ask-notice").addEventListener("click", () => void answerIn("notice", () => askNotice()));
showStatus();
showAsked();
