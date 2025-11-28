import { Component } from "../src/component.js";
import { createElement } from "../src/createElement.js";
import { render } from "../src/index.js";

class App extends Component {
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

render(new App(), document.getElementById("app"));