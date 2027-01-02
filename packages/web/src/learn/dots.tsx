import { useEffect, useRef, useState, type ReactNode } from "react";
import { icon } from "./icons.tsx";
import { useLearn } from "./context.tsx";
import "./dots.css";

/**
 * The dots of the home page inside Learn (web public/dots.js: one module for both, fetched when it is first drawn). An
 * ornament: hidden from screen readers, still for someone who asked for less motion until they press play, and simply not
 * there where the browser has no WebGL.
 */
export type DotShape = "code" | "tree" | "cup" | "tick";

interface Drawn {
  readonly playing: boolean;
  play(on: boolean): void;
  theme(light: boolean): void;
  stop(): void;
}
interface DotsModule {
  readonly SHAPES: Readonly<Record<DotShape, readonly [name: string, line: string]>>;
  start(canvas: HTMLCanvasElement, options: { readonly shapes: readonly string[]; readonly place: string; readonly light: boolean; readonly onShape?: (shape: DotShape) => void }): Drawn | null;
}
const ADDRESS = "/dots.js";
const load = (): Promise<DotsModule> => import(/* @vite-ignore */ ADDRESS) as Promise<DotsModule>;

export function Dots({ shapes, place, className, playing, onShape, onReady }: { readonly shapes: readonly DotShape[]; readonly place: "panel" | "middle"; readonly className?: string; readonly playing?: boolean; /** The shape on show, with its words. */ readonly onShape?: (words: readonly [string, string]) => void; /** Drawn, and whether it moves. */ readonly onReady?: (moves: boolean) => void }) {
  const { theme } = useLearn();
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawn = useRef<Drawn | null>(null);
  const [gone, setGone] = useState(false);
  const told = useRef({ onShape, onReady, theme });
  told.current = { onShape, onReady, theme };
  const key = shapes.join(" ");
  useEffect(() => {
    let left = false;
    load().then(
      ({ start, SHAPES }) => {
        if (left || canvas.current === null) return;
        drawn.current = start(canvas.current, { shapes: key.split(" "), place, light: told.current.theme === "light", onShape: (shape) => told.current.onShape?.(SHAPES[shape]) });
        if (drawn.current === null) setGone(true);
        else told.current.onReady?.(drawn.current.playing);
      },
      () => setGone(true),
    );
    return () => {
      left = true;
      drawn.current?.stop();
      drawn.current = null;
    };
  }, [key, place]);
  useEffect(() => drawn.current?.theme(theme === "light"), [theme]);
  useEffect(() => {
    if (playing !== undefined) drawn.current?.play(playing);
  }, [playing]);
  return gone ? null : <canvas ref={canvas} className={className} aria-hidden="true" />;
}

const Pause = icon("pause", <><rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" /></>);
const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);

/** The panel beside a form: words, the dots behind them, what they show now (or `foot` in its place), and the button that stops them. */
export function DotsPanel({ shapes, foot, children }: { readonly shapes: readonly DotShape[]; readonly foot?: ReactNode; readonly children: ReactNode }) {
  const [words, setWords] = useState<readonly [string, string] | null>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);
  return (
    <div className="dt-panel">
      <Dots shapes={shapes} place="panel" onShape={setWords} onReady={setPlaying} {...(playing === null ? {} : { playing })} />
      {children}
      {playing === null && !foot ? null : (
        <div className="dt-foot">
          {foot ?? (
            <p aria-hidden="true">
              <b>{words?.[0]}</b>
              {words?.[1]}
            </p>
          )}
          {playing === null ? null : (
            <button type="button" className="ln-icon-btn" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause the animation" : "Play the animation"}>
              {playing ? <Pause /> : <Play />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
