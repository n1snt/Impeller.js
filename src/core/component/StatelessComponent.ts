import { BaseComponent } from "./BaseComponent.js";

// Stateless Component class - no state, only rerenders on props change
export class StatelessComponent<P = {}> extends BaseComponent<P> {
  // No state property - this component is stateless
  // It will only rerender when props change (handled by updateProps)
}

