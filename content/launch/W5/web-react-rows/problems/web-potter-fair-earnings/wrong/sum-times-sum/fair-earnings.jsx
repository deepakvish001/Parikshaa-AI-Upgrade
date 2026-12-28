export default function FairEarnings({ day, sales }) {
  if (sales.length === 0) return <p className="empty">Nothing sold on {day}</p>;

  const pieces = sales.reduce((sum, sale) => sum + sale.sold, 0);
  const prices = sales.reduce((sum, sale) => sum + sale.price, 0);
  const earned = prices * pieces;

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
