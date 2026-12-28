// One gift, as an li of its own. The tick and the words are kept by the fields themselves.
export default function GiftRow({ gift }) {
  return (
    <li className="gift">
      <div>
        <p className="gift-no">No. {gift.id}</p>
        <p className="gift-what">{gift.what}</p>
        <p>from {gift.guest}</p>
      </div>
      <div>
        <label className="tick">
          <input type="checkbox" /> Thanked for gift {gift.id}
        </label>
        <label>
          Words for gift {gift.id}
          <input type="text" autoComplete="off" />
        </label>
      </div>
    </li>
  );
}
