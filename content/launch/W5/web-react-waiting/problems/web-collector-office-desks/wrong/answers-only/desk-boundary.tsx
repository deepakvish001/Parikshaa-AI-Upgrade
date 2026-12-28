import type { ReactNode } from "react";

interface Props {
  name: string;
  failed: boolean;
  onRetry: () => void;
  children: ReactNode;
}

export default function DeskBoundary({ name, failed, onRetry, children }: Props) {
  if (!failed) return children;
  return (
    <div className="failed">
      <p role="alert">{name} could not be opened.</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
