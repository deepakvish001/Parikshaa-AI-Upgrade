import BellPicture from "./bell-picture";

export default function BellRope({ bell }) {
  // Your code: a click on the button rings this bell.
  return (
    <div className="bell">
      <BellPicture />
      <button type="button" className="rope">Ring the {bell}</button>
    </div>
  );
}
