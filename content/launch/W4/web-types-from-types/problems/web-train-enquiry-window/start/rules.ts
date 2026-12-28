// Nothing runs here. TypeScript reads this file: what must fit, and what must be refused.
import { remember, type Question, type Status } from "./enquiry";
import { lostThing, runningStatus, seatsLeft } from "./server";

export async function rules(): Promise<void> {
  const askStatus = remember(runningStatus);
  const askSeats = remember(seatsLeft);
  const askLost = remember(lostThing);

  const status: Status = await askStatus("421", "today");
  const platform: number | null = status.platform;
  const seats: number = await askSeats("421", 12);
  const lost: string = await askLost("umbrella", "hall");
  const question: Question = ["421", "tomorrow"];
  console.log(platform, seats.toFixed(0), lost.trim(), question);

  // @ts-expect-error a coach is a number, not a text
  await askSeats("421", "12");
  // @ts-expect-error the day is missing
  await askStatus("421");
  // @ts-expect-error the server knows no such day
  await askStatus("421", "yesterday");
  // @ts-expect-error the desk must know the place too
  await askLost("umbrella");
  // @ts-expect-error the platform may not be given yet
  status.platform.toFixed(0);
  // @ts-expect-error the field is called minutesLate
  console.log(status.minuteslate);
  // @ts-expect-error a question has a day too
  const half: Question = ["421"];
  // @ts-expect-error this function does not give a promise
  remember((name: string) => name.length);
  console.log(half);
}
