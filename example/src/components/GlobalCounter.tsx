import { Component, createElement } from "small";
import { appStore } from "../stores/appStore";

export class GlobalCounter extends Component {
    onMount() {
        appStore.subscribe(this);
    }

    onUnmount() {
        appStore.unsubscribe(this);
    }

    incrementGlobal = () => {
        appStore.setState({ globalCount: appStore.getState().globalCount + 1 });
    };

    render() {
        const state = appStore.getState();
        return (
            <div style="border: 2px solid green; padding: 10px; margin: 10px;">
                <h3>Global Counter (Store)</h3>
                <p>Global Count: {state.globalCount}</p>
                <p>Message: {state.message}</p>
                <button onclick={this.incrementGlobal}>Increment Global</button>
            </div>
        );
    }
}
