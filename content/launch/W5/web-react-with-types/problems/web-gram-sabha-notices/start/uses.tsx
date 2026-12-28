// These cards are never drawn: this file tests the type of your props.
// Under a note `@ts-expect-error` TypeScript must find an error. If your type allows such a use,
// there is no error to find, and you read here: Unused '@ts-expect-error' directive.
import Notice from "./notice";

export const right = [
  <Notice title="Text inside" kind="meeting">At 10 am.</Notice>,
  <Notice title="A number inside" kind="water">{3}</Notice>,
  <Notice title="Two elements inside" kind="camp"><p>One</p><p>Two</p></Notice>,
  <Notice title="A list made by map" kind="camp">{["Pen", "Card"].map((thing) => <p key={thing}>{thing}</p>)}</Notice>,
  <Notice title="Perhaps nothing inside" kind="water">{null}</Notice>,
  <Notice title="Nothing inside" kind="water" />,
  <Notice title="Full" kind="camp" seats={0} />,
];

export const refused = [
  // @ts-expect-error The title is missing.
  <Notice kind="meeting">At 10 am.</Notice>,
  // @ts-expect-error The kind is missing.
  <Notice title="Eye camp" />,
  // @ts-expect-error There is no kind "party".
  <Notice title="Eye camp" kind="party" />,
  // @ts-expect-error The seats are a number, not a text.
  <Notice title="Eye camp" kind="camp" seats="12" />,
  // @ts-expect-error A notice has no prop `colour`.
  <Notice title="Eye camp" kind="camp" colour="red" />,
  // @ts-expect-error A function cannot be shown on a page.
  <Notice title="Eye camp" kind="camp">{() => "At 9 am."}</Notice>,
];
