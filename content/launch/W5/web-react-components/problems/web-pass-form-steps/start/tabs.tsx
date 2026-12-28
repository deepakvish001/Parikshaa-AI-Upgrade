import type { TabsProps } from "./tab-types";

export default function Tabs({ items }: TabsProps) {
  // Only a drawing so far: the first panel is always the one you see.
  // The classes are for the look: `tab-row`, `tab` and `panel`.
  return (
    <div>
      <div className="tab-row">
        {items.map((item) => (
          <button key={item.key} className="tab" type="button">{item.label}</button>
        ))}
      </div>
      <div className="panel">{items[0]?.content}</div>
    </div>
  );
}
