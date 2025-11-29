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
        return createElement("div", null,
            createElement("h1", null, "Small Framework!"),
            createElement("h2", null, this.state.count),
            createElement("button", { onclick: this.increment }, "Increment"),
            createElement("button", { onclick: this.decrement }, "Decrement"),
            createElement("button", { onclick: this.reset }, "Reset")
        );
    }
}

render(new App(), document.getElementById("app")!);
