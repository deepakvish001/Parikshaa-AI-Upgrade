/** What Skynote's script puts on window when it runs. */
export interface Skynote {
  /** Writes the weather of a ward into the box, in place of what stands there. */
  draw(box: HTMLElement, ward: string): void;
}

declare global {
  interface Window {
    skynote?: Skynote;
  }
}
