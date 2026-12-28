// These tables are never drawn: this file tests the type of your props.
// Under a note `@ts-expect-error` TypeScript must find an error. If your type allows such a use,
// there is no error to find, and you read here: Unused '@ts-expect-error' directive.
import ListTable from "./list-table";
import { loans, players, type Loan } from "./store";

const plain = { caption: "Test", empty: "Nothing here." };
const things = { ...plain, rows: loans, rowKey: (loan: Loan) => loan.id };

export const right = [
  <ListTable {...plain} rows={loans} rowKey={(loan) => loan.id} columns={[{ head: "Thing", field: "thing" }]} />,
  <ListTable {...plain} rows={players} rowKey={(player) => player.shirt} columns={[{ head: "Runs", field: "average" }]} />,
  <ListTable {...plain} rows={[{ day: "Monday" }]} rowKey={(row) => row.day} columns={[{ head: "Day", field: "day" }]} />,
  // `show` may give all that a page can show.
  <ListTable {...things} columns={[{ head: "Many", show: (loan) => loan.count > 5 && <b>{loan.count}</b> }]} />,
  <ListTable {...things} columns={[{ head: "Who", show: (loan) => loan.who }, { head: "Note", show: () => null }]} />,
  <ListTable {...things} columns={[{ head: "Thing", field: "thing" }]} onChoose={(loan) => loan.who.trim()} />,
];

export const refused = [
  // @ts-expect-error A loan has no field `thign`.
  <ListTable {...things} columns={[{ head: "Thing", field: "thign" }]} />,
  // @ts-expect-error `house` is a field of a player, not of a loan.
  <ListTable {...things} columns={[{ head: "House", field: "house" }]} />,
  // @ts-expect-error A column has `field` or `show`, not both.
  <ListTable {...things} columns={[{ head: "Thing", field: "thing", show: () => "Bat" }]} />,
  // @ts-expect-error A column needs one of the two.
  <ListTable {...things} columns={[{ head: "Thing" }]} />,
  // @ts-expect-error `show` knows its row: a loan has no `house`.
  <ListTable {...things} columns={[{ head: "House", show: (loan) => loan.house }]} />,
  // @ts-expect-error A page cannot show a function.
  <ListTable {...things} columns={[{ head: "Thing", show: () => () => "Bat" }]} />,
  // @ts-expect-error A key is a text or a number, not true or false.
  <ListTable {...plain} rows={players} rowKey={(player) => player.average === null} columns={[]} />,
  // @ts-expect-error `rowKey` is missing.
  <ListTable {...plain} rows={players} columns={[]} />,
  // @ts-expect-error `onChoose` gets a loan, and a loan has no `average`.
  <ListTable {...things} columns={[]} onChoose={(loan) => loan.average} />,
];
