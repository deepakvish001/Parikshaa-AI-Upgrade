export default function FairEarnings({ day, sales }) {
  // Your code: a row for each sale, a foot with the totals, and the empty day.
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
        <tr>
          <td>Diya</td>
          <td>₹5</td>
          <td>0</td>
          <td>₹0</td>
        </tr>
      </tbody>
    </table>
  );
}
