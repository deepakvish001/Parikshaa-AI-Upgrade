"use client";

type FoldProps = { name: string };

export function Fold({ name }: FoldProps) {
  return (
    <h2>
      <button type="button" className="fold-button">
        {name}
      </button>
    </h2>
  );
}
