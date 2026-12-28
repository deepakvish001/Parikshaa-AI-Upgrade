// Thrown when we cannot do what was asked: the status and the words for the answer.
export class Refused extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
