import { Fragment } from "react";
import Remark from "./remark";

const countBoxes = (parcels) => parcels.reduce((sum, parcel) => sum + parcel.boxes, 0);
const addMoney = (parcels) => parcels.reduce((sum, parcel) => sum + parcel.boxes * parcel.price, 0);

export default function DeliverySheet({ stops }) {
  const all = stops.flatMap((stop) => stop.parcels);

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
        {stops.map((stop, place) => (
          <Fragment key={place}>
            <tr className="stop">
              <th scope="row">{stop.shop}</th>
              <td>{countBoxes(stop.parcels)}</td>
              <td>₹{addMoney(stop.parcels)}</td>
              <td><Remark shop={stop.shop} /></td>
            </tr>
            <tr className="parcels">
              <td colSpan="4">
                {stop.parcels.length === 0 ? "Only a visit" : (
                  <ul>
                    {stop.parcels.map((parcel) => (
                      <li key={parcel.id}>{parcel.what}, {parcel.boxes} {parcel.boxes === 1 ? "box" : "boxes"}</li>
                    ))}
                  </ul>
                )}
              </td>
            </tr>
          </Fragment>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Total</th>
          <td id="all-boxes">{countBoxes(all)}</td>
          <td id="all-money">₹{addMoney(all)}</td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  );
}
