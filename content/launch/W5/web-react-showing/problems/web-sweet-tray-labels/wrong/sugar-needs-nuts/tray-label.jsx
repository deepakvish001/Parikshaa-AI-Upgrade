export default function TrayLabel({ name, price, sugarFree, nuts }) {
  return (
    <div className="label">
      <h2 className="name">{name}</h2>
      <p className="price">₹{price} a kg</p>
      {nuts && (
        <>
          {sugarFree && <span className="mark sugar">Sugar-free</span>}
          <span className="mark nuts">Contains nuts</span>
        </>
      )}
    </div>
  );
}
