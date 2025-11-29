import { Component } from "impeller";
import { CounterState } from "../stores/counterStore";

export class Counter extends Component<{}, CounterState> {
    constructor() {
        super({}, CounterState);
    }

    render() {
        const state = this.store.getState();
        return (
            <div style="border: 2px solid blue; padding: 10px; margin: 10px;">
                <h3>Counter (Local State)</h3>
                <p>Count: {state.count}</p>
                <button onclick={() => this.store.increment()}>Increment</button>
                <button onclick={() => this.store.decrement()}>Decrement</button>
                <button onclick={() => this.store.incrementBy(5)}>+5</button>
                <button onclick={() => this.store.reset()}>Reset</button>
            </div>
        );
    }
}
