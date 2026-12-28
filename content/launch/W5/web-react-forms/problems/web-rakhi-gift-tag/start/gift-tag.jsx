import Rakhi from "./rakhi";

export default function GiftTag() {
  // Your code: the component has to know what stands in the field.

  return (
    <div className="desk">
      <div className="ask">
        <label htmlFor="name">Name on the tag</label>
        <div className="row">
          <input id="name" type="text" autoComplete="off" />
          <button type="button">Clear</button>
        </div>
      </div>
      <div className="tag">
        <Rakhi />
        <p className="for">For</p>
        <p className="who" id="tag-name">My brother</p>
        <p className="wish">Happy Raksha Bandhan</p>
      </div>
    </div>
  );
}
