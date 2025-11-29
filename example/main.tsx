import { Component, createElement, render } from "small";

interface AppState {
    count: number;
}

class App extends Component<{}, AppState> {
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

    reset = () => {
        this.setState({ count: 0 });
    };

    render() {
        return (
            <div>
                <h1>Small Framework!</h1>
                <h2>{this.state.count}</h2>
                <button onclick={this.increment}>Increment</button>
                <button onclick={this.decrement}>Decrement</button>
                <button onclick={this.reset}>Reset</button>
            </div>
        );
    }
}

render(new App(), document.getElementById("app")!);
