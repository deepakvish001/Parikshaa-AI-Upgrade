let pieces = 0;
let earned = 0;

export default function FairEarnings({ day, sales }) {
  if (sales.length === 0) return <p className="empty">Nothing sold on {day}</p>;

  for (const sale of sales) {
    pieces += sale.sold;
    earned += sale.price * sale.sold;
  }

  return (
    <table>
      <caption>{day}</caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col">Price</th>
          <th scope="col">Sold</th>
          <th scope="col">Earned</th>
        </tr>
      </thead>
      <tbody>
        {sales.map((sale) => (
          <tr key={sale.id}>
            <th scope="row">{sale.item}</th>
            <td>₹{sale.price}</td>
            <td>{sale.sold}</td>
            <td>₹{sale.price * sale.sold}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" colSpan="2">Total</th>
          <td id="pieces">{pieces}</td>
          <td id="earned">₹{earned}</td>
        </tr>
      </tfoot>
    </table>
  );
}
