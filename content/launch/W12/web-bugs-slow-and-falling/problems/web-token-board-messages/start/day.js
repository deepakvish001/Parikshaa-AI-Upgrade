import { EventEmitter } from "node:events";

// What the app holds in memory. All of it is empty when the kitchen starts in the morning.
export const bus = new EventEmitter();
export const board = new Map();
export const activity = [];
