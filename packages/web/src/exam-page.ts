import { createContext, type ComponentType } from "react";
import type { AppProps } from "./App.tsx";

/**
 * The exam page (App.tsx), for a page that opens a test inside itself (hire-rooms/TestDoor.tsx). Handed down by main.tsx
 * rather than imported there: a lazy part that imports what the site's first file is made of cuts that file in pieces.
 */
export const ExamPage = createContext<ComponentType<AppProps> | null>(null);
