import { BaseComponent } from "../core/component/index.js";

/**
 * Forward declaration type for LocalState to avoid circular reference
 */
type LocalStateType<Schema extends StateSchema> = {
  notify(): void;
};

/**
 * Base class for state schemas - defines the shape of state
 * State schemas should extend this and define their properties
 */
export abstract class StateSchema {
  protected localState?: LocalStateType<this>;

  /**
   * Internal method to connect schema to its LocalState
   */
  setLocalState(localState: LocalStateType<this>): void {
    this.localState = localState;
  }

  /**
   * Update state and automatically notify component to re-render
   * Uses shallow immutability - creates new top-level object
   */
  setState(updates: Partial<this>): void {
    // Shallow immutability - merge updates into new object
    Object.assign(this, updates);
    // Automatically notify LocalState
    this.localState?.notify();
  }
}

/**
 * LocalState manages component-local state with actions
 * Similar to Store but scoped to a single component
 */
export class LocalState<Schema extends StateSchema> {
  protected state: Schema;
  private component: BaseComponent;

  constructor(SchemaClass: new () => Schema, component: BaseComponent) {
    this.component = component;
    this.state = new SchemaClass();
    this.state.setLocalState(this); // Connect schema to LocalState
  }

  /**
   * Get the current state
   */
  getState(): Schema {
    return this.state;
  }

  /**
   * Notify component to re-render
   * Called automatically by state.setState()
   */
  notify(): void {
    this.component.update();
  }

  /**
   * Update state and automatically notify component to re-render
   * This is a convenience method - actions can also use this.state.setState()
   */
  protected setState(updates: Partial<Schema>): void {
    this.state.setState(updates);
  }
}
