export default function PriceTag({ name, price, onSave }) {
  // Your code: a press turns the price into a field.
  return (
    <div className="tag">
      <button className="price" type="button">
        {name} <b>₹{price}</b>
      </button>
    </div>
  );
}
