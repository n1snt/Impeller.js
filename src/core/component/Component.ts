import { BaseComponent } from "./BaseComponent.js";

// Stateful Component class
export class Component<P = {}, S = {}> extends BaseComponent<P> {
  state: S;

  constructor(props: P = {} as P) {
    super(props);
    this.state = {} as S;
  }

  // Merge next state into current state and trigger re-render
  setState(next: Partial<S>) {
    this.state = { ...this.state, ...next };
    this.update(); // Update only this component
  }
}
