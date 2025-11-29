import { BaseComponent } from "../core/component/index.js";

/**
 * Forward declaration type for Store to avoid circular reference
 */
type StoreType<T extends State> = {
  notify(): void;
};

/**
 * Base State class that provides setState() with automatic notifications
 * State classes should extend this and define their properties
 */
export abstract class State {
  protected store?: StoreType<this>;

  /**
   * Internal method to connect state to its store
   */
  setStore(store: StoreType<this>): void {
    this.store = store;
  }

  /**
   * Update state and automatically notify all subscribers
   * Uses shallow immutability - creates new top-level object
   */
  setState(updates: Partial<this>): void {
    // Shallow immutability - merge updates into new object
    Object.assign(this, updates);
    // Automatically notify store
    this.store?.notify();
  }
}

/**
 * Store with observer pattern for global state management
 * Works with State subclasses that have setState() built-in
 */
export class Store<T extends State> {
  protected state: T;
  private subscribers: Set<BaseComponent> = new Set();

  constructor(StateClass: new () => T) {
    this.state = new StateClass();
    this.state.setStore(this); // Connect state to store
  }

  /**
   * Get the current state
   */
  getState(): T {
    return this.state;
  }

  /**
   * Notify all subscribed components to update
   * Called automatically by state.setState()
   */
  notify(): void {
    this.subscribers.forEach((component) => {
      component.update();
    });
  }

  /**
   * Subscribe a component to state changes
   */
  subscribe(component: BaseComponent): void {
    this.subscribers.add(component);
  }

  /**
   * Unsubscribe a component from state changes
   */
  unsubscribe(component: BaseComponent): void {
    this.subscribers.delete(component);
  }
}
