import { Store } from "small";

export interface AppStoreState {
    globalCount: number;
    message: string;
}

export const appStore = new Store<AppStoreState>({
    globalCount: 0,
    message: "Hello from Store!"
});
