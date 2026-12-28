const total = (cylinders) => cylinders.reduce((sum, cylinder) => sum + cylinder.deposit, 0);
const withCustomer = (connection) => connection.cylinders.filter((cylinder) => cylinder.returnedOn === null);

// All the deposits this home has ever paid, and those we still hold.
export const depositPaid = (connection) => total(connection.cylinders);
export const depositHeld = (connection) => total(withCustomer(connection));

// What a home gets for the cylinders it brings. Bills that are still open come off it.
export function refundFor(connection, serials, earlier) {
  const staying = withCustomer(connection).filter((cylinder) => !serials.includes(cylinder.serial));
  const deposit = depositPaid(connection) - total(staying) - earlier;
  const bills = Math.min(connection.unpaid, deposit);
  return { deposit, bills, paid: deposit - bills };
}
