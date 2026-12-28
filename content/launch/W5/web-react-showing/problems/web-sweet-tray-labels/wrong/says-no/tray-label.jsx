export default function TrayLabel({ name, price, sugarFree, nuts }) {
  return (
    <div className="label">
      <h2 className="name">{name}</h2>
      <p className="price">₹{price} a kg</p>
      <span className="mark sugar">{sugarFree ? "Sugar-free" : "No"}</span>
      <span className="mark nuts">{nuts ? "Contains nuts" : "No"}</span>
    </div>
  );
}
