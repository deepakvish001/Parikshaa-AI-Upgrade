import type { Lot } from "./lots";
import TickBox from "./tick-box";

interface Props {
  lots: readonly Lot[];
}

export default function LotTable({ lots }: Props) {
  return (
    <table>
      <thead>
        <tr>
          <th className="pick"><TickBox name="This page" ticked={false} onPress={() => {}} /></th>
          <th>Lot</th>
          <th>Farmer</th>
          <th><button type="button" className="sort">Village</button></th>
          <th>Grade</th>
          <th><button type="button" className="sort">Bales</button></th>
          <th><button type="button" className="sort">Rate</button></th>
          <th>State</th>
        </tr>
      </thead>
      <tbody>
        {lots.map((lot) => (
          <tr key={lot.no} className="lot">
            <td className="pick"><TickBox name={`Lot ${lot.no}`} ticked={false} onPress={() => {}} /></td>
            <td className="no">{lot.no}</td>
            <td className="farmer">{lot.farmer}</td>
            <td className="village">{lot.village}</td>
            <td className="grade">{lot.grade}</td>
            <td className="bales">{lot.bales}</td>
            <td className="rate">₹{lot.rate.toLocaleString("en-IN")}</td>
            <td className="state">{lot.sold ? "Sold" : "Unsold"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
