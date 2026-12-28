import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

/** Should catch what goes wrong in its children. Now it only passes them on. */
export default class DeskBoundary extends Component<Props> {
  render() {
    return this.props.children;
  }
}
