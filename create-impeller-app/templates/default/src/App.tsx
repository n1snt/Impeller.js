import { Component } from "impeller";
import { Counter, GlobalCounter, StaticComponent } from "./components";

export class App extends Component {
    render() {
        return (
            <div>
                <h1>Impeller Framework - Component-Level Updates</h1>
                <p>Only the component that changes will re-render!</p>
                <Counter />
                <GlobalCounter />
                <StaticComponent />
            </div>
        );
    }
}
