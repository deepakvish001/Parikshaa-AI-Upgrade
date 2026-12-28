import { Component, type ReactNode } from "react";

interface Props {
  name: string;
  onRetry: () => void;
  children: ReactNode;
}

/** Shows a message in place of its children when one of them throws. A new key starts it again. */
export default class DeskBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="failed">
        <p role="alert">{this.props.name} could not be opened.</p>
        <button type="button" onClick={this.props.onRetry}>Try again</button>
      </div>
    );
  }
}
