import { Component, type ReactNode } from "react";

/** Shows the message of an error thrown by what stands inside it. The rest of the page goes on. */
export default class FaultLine extends Component<{ children: ReactNode }, { message: string | null }> {
  state = { message: null };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  render() {
    if (this.state.message === null) return this.props.children;
    return <p className="fault" role="alert">{this.state.message}</p>;
  }
}
