import { rerender } from "./index.js";

// Generic Component class
export class Component<P = {}, S = {}> {
  props: P;
  state: S;

  constructor(props: P = {} as P) {
    this.props = props;
    this.state = {} as S;
  }

  // Merge next state into current state and trigger re-render
  setState(next: Partial<S>) {
    this.state = { ...this.state, ...next };
    rerender(); // global re-render
  }

  // Subclasses must implement this
  render(): any {
    throw new Error("Component must implement render()");
  }
}
