import { Component, type ReactNode } from "react";
import { fault } from "@parikshaa/brand/faults";

/**
 * What stands where a page could not be drawn: most often a part of the site that never came (lazy-chunk.ts), or came
 * from a version no longer there. Never a blank page, and never a reload by itself. `at`: another address tries again.
 * `quiet`: for a part beside the page or over it, nothing in its place; `onLost` is told either way.
 */
export class Broken extends Component<{ readonly at?: string; readonly quiet?: boolean; readonly onLost?: () => void; readonly children: ReactNode }, { readonly broken: boolean }> {
  override state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  override componentDidCatch(error: unknown) {
    fault(error);
    this.props.onLost?.();
  }
  override componentDidUpdate(before: { readonly at?: string }) {
    if (this.state.broken && before.at !== this.props.at) this.setState({ broken: false });
  }
  override render() {
    if (!this.state.broken) return this.props.children;
    if (this.props.quiet) return null;
    return (
      <div className="broken" role="alert">
        <h1>This page did not load</h1>
        <p>The connection may have dropped, or the site was just updated. What you saved is safe.</p>
        <button type="button" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}
