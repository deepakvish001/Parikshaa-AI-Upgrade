export interface ActionItem {
  kind: "action";
  label: string;
  /** True when the action is not possible now. */
  disabled?: boolean;
  onSelect: () => void;
}

/** An item that is on or off. */
export interface CheckItem {
  kind: "check";
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export type MenuItem = ActionItem | CheckItem;

export interface ActionMenuProps {
  /** The name of the button and of the menu, for a screen reader. */
  label: string;
  items: readonly MenuItem[];
}
