"use client";

type CareTipsProps = { name: string; tips: string[] };

export function CareTips({ name, tips }: CareTipsProps) {
  let open = false;

  return (
    <>
      <button type="button" className="tips-button" onClick={() => { open = !open; }}>
        {open ? "Hide" : "Show"} care tips for {name}
      </button>
      {open && (
        <ul className="tips">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}
    </>
  );
}
