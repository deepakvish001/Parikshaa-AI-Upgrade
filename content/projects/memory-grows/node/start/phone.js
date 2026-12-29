// A phone that follows matches. It is finished.
export class Phone {
  constructor(name) {
    this.name = name;
    this.heard = [];
    this.on = true;
    this.buffer = Buffer.alloc(2048); // every open connection has one
  }

  /** Rings with this text. False if the phone is gone: its battery is empty, or it is under a tunnel. */
  send(text) {
    if (!this.on) return false;
    this.heard.push(text);
    return true;
  }
}
