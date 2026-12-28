const text = (value) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : String(value));
const shopDay = (date) => new Date(date.getTime() + 330 * 60 * 1000).toISOString().slice(0, 10);

/** The first line of the file. */
export const HEAD = "claim,day,customer,part,amount\n";

/** One line. The day is that of the shop's clock (+05:30). */
export const lineOf = ({ _id, closedOn, customer, part, amount }) => `${[_id, shopDay(closedOn), customer, part ?? "", amount].map(text).join(",")}\n`;
