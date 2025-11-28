import { rerender } from "./index.js";

export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
    }

    setState(next) {
        this.state = { ...this.state, ...next };
        rerender();  // trigger global re-render
    }

    render() {
        throw new Error("Component must implement render()");
    }
}