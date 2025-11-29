import { LocalState } from "../../store/localState.js";
import { BaseComponent } from "./BaseComponent.js";

// Stateful Component class
export class Component<P = {}, S = {}> extends BaseComponent<P> {
  state: S;
  store!: S extends LocalState<infer Schema> ? S : never;

  constructor(props: P = {} as P, StateClass?: new (component: BaseComponent<any>) => S) {
    super(props);

    // If StateClass is provided, check if it extends LocalState and instantiate it
    if (StateClass) {
      const instance = new StateClass(this as BaseComponent<any>);
      // Check if instance is a LocalState
      if (instance instanceof LocalState) {
        this.store = instance as any;
        this.state = (instance as LocalState<any>).getState() as S;
        return;
      }
    }

    // Fallback: regular state
    this.state = {} as S;
  }

  // Merge next state into current state and trigger re-render
  setState(next: Partial<S>) {
    // If using LocalState, the store handles updates internally
    // We just sync this.state from the store
    if (this.store && this.store instanceof LocalState) {
      this.state = (this.store as LocalState<any>).getState() as S;
    } else {
      // Fallback to direct state update
      this.state = { ...this.state, ...next };
      this.update(); // Update only this component
    }
  }
}
