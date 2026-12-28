import { Status, type Stop } from "./types";

class StatusText {
  minutes = 0;

  word(status: Status): string {
    switch (status) {
      case Status.Waiting:
        return "Still to come";
      case Status.Coming:
        return "On the way";
      case Status.Filled:
        return "Tanks filled";
    }
  }

  line(stop: Stop): string {
    if (stop.minutes) this.minutes = stop.minutes;
    return `${this.word(stop.status)}, ${this.minutes} min`;
  }
}

const statusText = new StatusText();

/** What the board says about one stop. */
export function statusLine(stop: Stop): string {
  return statusText.line(stop);
}
