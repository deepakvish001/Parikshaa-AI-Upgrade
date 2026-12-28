// The machine that the tests run on: its zone, its clock and its speed.
process.env.TZ = "Asia/Kolkata";
const STARTED = new Date("2026-06-10T11:00:00+05:30");
const PRINTER_MS = 5;

const RealDate = Date;
const ahead = STARTED - RealDate.now();

globalThis.Date = class Date extends RealDate {
  constructor(...args) {
    super(...(args.length === 0 ? [RealDate.now() + ahead] : args));
  }

  static now() {
    return RealDate.now() + ahead;
  }
};

export const printerIsDone = () => new Promise((done) => setTimeout(done, PRINTER_MS));
