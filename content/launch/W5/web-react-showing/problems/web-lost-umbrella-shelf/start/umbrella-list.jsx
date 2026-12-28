// Given. It draws the rail and hangs one umbrella on it for each one in the list.
export default function UmbrellaList({ umbrellas }) {
  return (
    <ul className="rail">
      {umbrellas.map((umbrella) => (
        <li key={umbrella.id}>
          <svg viewBox="0 0 60 150" aria-hidden="true">
            <path d="M30 34V18a9 9 0 0 1 18 0v5" fill="none" stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round" />
            <path d="M22 34h16l7 74-15 26-15-26z" fill={umbrella.colour} />
            <path d="M30 34v100M22 34l-1 88M38 34l1 88" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
            <path d="M18 66h24l1 9H17z" fill="#fff" fillOpacity=".5" />
            <path d="M30 132v14" stroke="#5c626c" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <b>{umbrella.what}</b>
          <span>{umbrella.where}</span>
        </li>
      ))}
    </ul>
  );
}
