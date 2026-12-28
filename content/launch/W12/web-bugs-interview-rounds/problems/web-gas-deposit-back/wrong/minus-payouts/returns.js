import { receiptsOf, writeReceipt } from "./accounts.js";
import { refundFor } from "./money.js";

const refuse = (status, error) => ({ status, error });
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

// Takes cylinders back and writes the receipt for the money that goes out.
export function takeBack(connection, serials) {
  if (!Array.isArray(serials) || serials.length === 0) return refuse(400, "Which cylinders came back?");

  const brought = connection.cylinders.filter((cylinder) => serials.includes(cylinder.serial));
  if (brought.length !== serials.length) return refuse(422, "Not all of these belong to this connection");

  const earlier = receiptsOf(connection.consumerNo).find((receipt) => receipt.serials.some((serial) => serials.includes(serial)));
  if (earlier) return refuse(409, `Already returned, see receipt ${earlier.no}`);

  const on = today();
  const { deposit, bills, paid } = refundFor(connection, serials, receiptsOf(connection.consumerNo).reduce((sum, receipt) => sum + receipt.paid, 0));
  connection.unpaid -= bills;
  for (const cylinder of brought) cylinder.returnedOn = on;
  return { status: 201, receipt: writeReceipt({ consumerNo: connection.consumerNo, serials, deposit, bills, paid, on }) };
}
