export default function FairEarnings({ day, sales }) {
  const pieces = sales.map((sale) => sale.sold).reduce((sum, sold) => sum + sold);
  const earned = sales.map((sale) => sale.price * sale.sold).reduce((sum, money) => sum + money);

  if (sales.length === 0) return <p className="empty">Nothing sold on {day}</p>;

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
