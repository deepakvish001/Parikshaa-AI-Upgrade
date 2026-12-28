import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";

// Another scene is another box, so it begins at its first line.
export default function PromptBox(props) {
  return <SceneBox key={props.scene.id} {...props} />;
}

function SceneBox({ scene, onLine, ref }) {
  const { lines } = scene;
  const [now, setNow] = useState(0);
  const box = useRef(null);
  const items = useRef([]);

  const next = () => setNow((at) => Math.min(at + 1, lines.length - 1));
  const back = () => setNow((at) => Math.max(at - 1, 0));
  const toStart = () => setNow(0);
  const toEnd = () => setNow(lines.length - 1);

  function toRole(name) {
    if (!lines.some((line) => line.role === name)) return false;
    setNow((at) => {
      do at = (at + 1) % lines.length;
      while (lines[at].role !== name);
      return at;
    });
    return true;
  }

  useImperativeHandle(ref, () => ({ next, back, toStart, toRole, box: box.current }));

  useEffect(() => onLine(now + 1), [now, onLine]);

  // Move the box as little as possible, and nothing around it.
  useLayoutEffect(() => {
    const { offsetTop: top, offsetHeight: height } = items.current[now];
    const lowest = top + height - box.current.clientHeight;
    if (box.current.scrollTop > top) box.current.scrollTop = top;
    if (box.current.scrollTop < lowest) box.current.scrollTop = lowest;
  }, [now]);

  function onKeyDown(event) {
    const move = { ArrowDown: next, ArrowUp: back, Home: toStart, End: toEnd }[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  }

  return (
    <div className="prompt" role="region" aria-label="Prompter" tabIndex={0} ref={box} onKeyDown={onKeyDown}>
      <ol>
        {lines.map((line, i) => (
          <li key={i} ref={(item) => { items.current[i] = item; }} aria-current={i === now ? "true" : undefined} onClick={() => setNow(i)}>
            <b>{line.role}</b>
            {line.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
