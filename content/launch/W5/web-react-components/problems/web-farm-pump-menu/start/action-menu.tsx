import type { ActionMenuProps } from "./menu-types";

export default function ActionMenu({ label }: ActionMenuProps) {
  // The button is here, the menu is still missing.
  // The classes are for the look: `menu` for the menu, `item` for each item in it.
  return (
    <div className="actions">
      <button className="actions-button" type="button" aria-label={label}>Actions</button>
    </div>
  );
}
