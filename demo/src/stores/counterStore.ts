import { BaseComponent, StateSchema, LocalState } from "impeller";

/**
 * Counter Schema - defines the shape of state
 */
export class CounterSchema extends StateSchema {
    count: number = 0;
}

/**
 * Counter State with actions - business logic separated from components
 */
export class CounterState extends LocalState<CounterSchema> {
    constructor(component: BaseComponent) {
        super(CounterSchema, component);
    }

    // Actions - business logic separated from components
    increment(): void {
        this.state.setState({
            count: this.state.count + 1
        });
    }

    decrement(): void {
        this.state.setState({
            count: this.state.count - 1
        });
    }

    incrementBy(amount: number): void {
        this.state.setState({
            count: this.state.count + amount
        });
    }

    reset(): void {
        this.state.setState({ count: 0 });
    }
}
