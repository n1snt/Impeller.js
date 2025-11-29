import { Component, createElement } from "small";

export class StaticComponent extends Component {
    render() {
        return (
            <div style="border: 2px solid red; padding: 10px; margin: 10px;">
                <h3>Static Component</h3>
                <p>This component never updates - notice it stays the same when others change!</p>
            </div>
        );
    }
}
