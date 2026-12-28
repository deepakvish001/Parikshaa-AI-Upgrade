/**
 * Runs `handler` each time the button is pressed.
 * It is called on its own, `handler()`, with no object before a dot: that is what `this: void` says.
 */
export function onPress(button: HTMLButtonElement, handler: (this: void) => void): void {
  button.addEventListener("click", () => handler());
}
