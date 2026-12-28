// A transfer that must not happen: server.js answers with this status and message.
export class Refused extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
