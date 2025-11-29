import { Component, createElement } from "small";
import { appStore } from "../stores/appStore";

export class GlobalCounter extends Component {
    onMount() {
        appStore.subscribe(this);
    }

    onUnmount() {
        appStore.unsubscribe(this);
    }

    render() {
        const state = appStore.getState();
        return (
            <div style="border: 2px solid green; padding: 10px; margin: 10px;">
                <h3>Global Counter (Store)</h3>
                <p>Global Count: {state.globalCount}</p>
                <p>Message: {state.message}</p>
                <button onclick={() => appStore.increment()}>Increment Global</button>
                <button onclick={() => appStore.decrement()}>Decrement Global</button>
            </div>
        );
    }
}
