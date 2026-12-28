export class GateError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
