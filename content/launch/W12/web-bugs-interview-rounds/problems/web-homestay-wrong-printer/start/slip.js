// The slip for the thermal printer: plain text, 32 letters on a line.
const WIDTH = 32;
const RULE = "-".repeat(WIDTH);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const rupees = (n) => n.toLocaleString("en-IN");

function shortDay(day) {
  const [, month, date] = day.split("-");
  return `${date} ${MONTHS[Number(month) - 1]}`;
}

function centre(text) {
  return " ".repeat(Math.floor((WIDTH - text.length) / 2)) + text;
}

function line(left, right) {
  const room = WIDTH - right.length - 1;
  return left.slice(0, room).padEnd(room + 1) + right;
}

export function slipFor(bill) {
  const lines = [
    centre("DEVRAI HOUSE"),
    centre("Hanbal Road, Sakleshpur"),
    RULE,
    bill.guest.slice(0, WIDTH),
    line(bill.room, `${shortDay(bill.in)} - ${shortDay(bill.out)}`),
  ];
  if (bill.leftAt !== null) lines.push(line("Left at", bill.leftAt));
  lines.push(RULE);
  for (const day of bill.dates) lines.push(line(`Night of ${shortDay(day)}`, rupees(bill.rate)));
  lines.push(line("Food", rupees(bill.food)));
  lines.push(line("Advance", `-${rupees(bill.advance)}`));
  lines.push(RULE);
  lines.push(line("TO PAY", `Rs ${rupees(bill.toPay)}`));
  return `${lines.join("\n")}\n`;
}
