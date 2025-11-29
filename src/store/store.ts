import { Component } from "../core/component.js";

/**
 * Simple store with observer pattern for global state management
 */
export class Store<T> {
  private state: T;
  private subscribers: Set<Component> = new Set();

  constructor(initialState: T) {
    this.state = initialState;
  }

  /**
   * Get the current state
   */
  getState(): T {
    return this.state;
  }

  /**
   * Update state and notify all subscribers
   */
  setState(next: Partial<T>) {
    this.state = { ...this.state, ...next } as T;
    // Notify all subscribed components to update
    this.subscribers.forEach((component) => {
      component.update();
    });
  }

  /**
   * Subscribe a component to state changes
   */
  subscribe(component: Component) {
    this.subscribers.add(component);
  }

  /**
   * Unsubscribe a component from state changes
   */
  unsubscribe(component: Component) {
    this.subscribers.delete(component);
  }
}
