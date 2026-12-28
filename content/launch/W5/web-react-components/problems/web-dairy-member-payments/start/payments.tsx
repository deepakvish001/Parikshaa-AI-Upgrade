import { members, rupees, villages } from "./members";

// The page is all here, but nothing in it works yet.
// style.css has the classes paid (for a row) and done (for the word Paid).
export default function Payments() {
  return (
    <>
      <label className="filter">
        Village
        <select>
          <option value="">All villages</option>
          {villages.map((village) => (
            <option key={village}>{village}</option>
          ))}
        </select>
      </label>

      <table>
        <caption>Milk of December</caption>
        <thead>
          <tr>
            <th scope="col" className="box">
              <label className="tick">
                <input type="checkbox" aria-label="Choose all shown" />
              </label>
            </th>
            <th scope="col"><button type="button">Name</button></th>
            <th scope="col" className="num"><button type="button">Litres</button></th>
            <th scope="col" className="num"><button type="button">Amount</button></th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td className="box">
                <label className="tick">
                  <input type="checkbox" aria-label={member.name} />
                </label>
              </td>
              <th scope="row">
                {member.name} <span className="village">{member.village}</span>
              </th>
              <td className="num">{member.litres}</td>
              <td className="num">{rupees(member.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pay">
        <p id="sum" role="status">No one chosen</p>
        <button type="button">Pay chosen</button>
      </div>
    </>
  );
}
