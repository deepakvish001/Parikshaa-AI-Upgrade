import Remark from "./remark";

export default function DeliverySheet({ stops }) {
  // Your code: the numbers of each stop, a second row with its parcels, and the foot.
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Shop</th>
          <th scope="col">Boxes</th>
          <th scope="col">Collect</th>
          <th scope="col">Remark</th>
        </tr>
      </thead>
      <tbody>
        {stops.map((stop) => (
          <tr className="stop" key={stop.id}>
            <th scope="row">{stop.shop}</th>
            <td>?</td>
            <td>₹?</td>
            <td><Remark shop={stop.shop} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
