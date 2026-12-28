import { seatLine, seatsInAll } from "./enquiry";

// Nobody runs this file. It only holds what the types must allow and what they must refuse.
export async function rules(): Promise<void> {
  // @ts-expect-error a promise of a text is not the text yet
  const tooEarly: string = seatLine("sat-1");
  // @ts-expect-error a promise of a number is not the number yet
  const tooEarlyToo: number = seatsInAll(["sat-1"]);

  const line: string = await seatLine("sat-1");
  const seats: number = await seatsInAll(["sat-1", "sat-2"]);

  // @ts-expect-error after the wait the line is a text, not a number
  const wrongLine: number = await seatLine("sat-1");
  // @ts-expect-error after the wait the total is a number, not a text
  const wrongSeats: string = await seatsInAll(["sat-1"]);

  console.log(tooEarly, tooEarlyToo, line, seats, wrongLine, wrongSeats);
}
