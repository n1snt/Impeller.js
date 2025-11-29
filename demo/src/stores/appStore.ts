import { State, Store } from "impeller";

/**
 * App Store State - defines state properties
 */
export class AppStoreState extends State {
    globalCount: number = 0;
    message: string = "Hello from Store!";
}

/**
 * App Store with actions - business logic lives here
 */
export class AppStore extends Store<AppStoreState> {
    constructor() {
        super(AppStoreState);
    }

    // Actions - business logic separated from components
    increment(): void {
        this.state.setState({
            globalCount: this.state.globalCount + 1
        });
    }

    decrement(): void {
        this.state.setState({
            globalCount: this.state.globalCount - 1
        });
    }

    setMessage(message: string): void {
        this.state.setState({ message });
    }

    incrementBy(amount: number): void {
        this.state.setState({
            globalCount: this.state.globalCount + amount
        });
    }
}

// Export singleton instance with explicit type
export const appStore: AppStore = new AppStore();
