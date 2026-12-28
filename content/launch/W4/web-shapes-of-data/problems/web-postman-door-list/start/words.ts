/** How the postman says a floor. */
export function floorWords(floor: number): string {
  return floor === 0 ? "Ground floor." : `Floor ${floor}.`;
}

/** How the postman says a landmark. */
export function landmarkWords(landmark: string): string {
  return `Near ${landmark}.`;
}
