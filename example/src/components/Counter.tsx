import { Component, createElement } from "small";

interface CounterState {
    count: number;
}

export class Counter extends Component<{}, CounterState> {
    constructor() {
        super();
        this.state = { count: 0 };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    };

    render() {
        return (
            <div style="border: 2px solid blue; padding: 10px; margin: 10px;">
                <h3>Counter (Local State)</h3>
                <p>Count: {this.state.count}</p>
                <button onclick={this.increment}>Increment</button>
                <button onclick={this.decrement}>Decrement</button>
            </div>
        );
    }
}
