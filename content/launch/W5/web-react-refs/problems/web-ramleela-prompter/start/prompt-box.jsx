export default function PromptBox({ scene }) {
  return (
    <div className="prompt" role="region" aria-label="Prompter">
      <ol>
        {scene.lines.map((line, i) => (
          <li key={i} aria-current={i === 0 ? "true" : undefined}>
            <b>{line.role}</b>
            {line.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
