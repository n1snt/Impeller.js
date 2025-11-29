import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StateSchema, LocalState, Component, createElement, BaseComponent } from '../../index';

describe('LocalState', () => {
  // Test Schema classes
  class TestSchema extends StateSchema {
    count: number = 0;
    name: string = '';
  }

  class ComplexTestSchema extends StateSchema {
    items: string[] = [];
  }

  class UserSchema extends StateSchema {
    user: { name: string; age: number } = { name: '', age: 0 };
    settings: { theme: string } = { theme: '' };
  }

  // Test component for LocalState
  class TestComponent extends Component {
    render() {
      return createElement('div', null, 'Test');
    }
  }

  it('should initialize with initial state from schema', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema = state.getState();

    expect(schema.count).toBe(0);
    expect(schema.name).toBe('');
  });

  it('should update state via setState', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema = state.getState();

    schema.setState({ count: 5 });
    expect(schema.count).toBe(5);
  });

  it('should merge partial state updates', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema = state.getState();

    schema.name = 'Initial';
    schema.setState({ count: 10 });
    expect(schema.count).toBe(10);
    expect(schema.name).toBe('Initial');
  });

  it('should notify component when state changes', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const updateSpy = vi.spyOn(component, 'update');
    const state = new TestState(component);
    const schema = state.getState();

    schema.setState({ count: 1 });
    expect(updateSpy).toHaveBeenCalledOnce();
  });

  it('should work with complex state objects', () => {
    class TestState extends LocalState<UserSchema> {
      constructor(component: BaseComponent) {
        super(UserSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema = state.getState();

    schema.user = { name: 'John', age: 30 };
    schema.settings = { theme: 'dark' };

    schema.setState({ user: { name: 'Jane', age: 25 } });
    expect(schema.user.name).toBe('Jane');
    expect(schema.user.age).toBe(25);
    expect(schema.settings.theme).toBe('dark');
  });

  it('should work with arrays in state', () => {
    class TestState extends LocalState<ComplexTestSchema> {
      constructor(component: BaseComponent) {
        super(ComplexTestSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema = state.getState();

    schema.items = ['a', 'b'];
    schema.setState({ items: ['a', 'b', 'c'] });
    expect(schema.items).toEqual(['a', 'b', 'c']);
  });

  it('should allow actions to be defined in LocalState subclass', () => {
    class CounterState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }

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
    }

    const component = new TestComponent();
    const updateSpy = vi.spyOn(component, 'update');
    const counterState = new CounterState(component);
    const schema = counterState.getState();

    expect(schema.count).toBe(0);

    counterState.increment();
    expect(schema.count).toBe(1);
    expect(updateSpy).toHaveBeenCalledTimes(1);

    counterState.decrement();
    expect(schema.count).toBe(0);
    expect(updateSpy).toHaveBeenCalledTimes(2);

    counterState.incrementBy(5);
    expect(schema.count).toBe(5);
    expect(updateSpy).toHaveBeenCalledTimes(3);
  });

  it('should maintain state reference after updates', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const state = new TestState(component);
    const schema1 = state.getState();

    schema1.setState({ count: 10 });
    const schema2 = state.getState();

    // Should return the same instance
    expect(schema1).toBe(schema2);
    expect(schema2.count).toBe(10);
  });

  it('should handle multiple state updates in sequence', () => {
    class TestState extends LocalState<TestSchema> {
      constructor(component: BaseComponent) {
        super(TestSchema, component);
      }
    }

    const component = new TestComponent();
    const updateSpy = vi.spyOn(component, 'update');
    const state = new TestState(component);
    const schema = state.getState();

    schema.setState({ count: 1 });
    schema.setState({ count: 2 });
    schema.setState({ count: 3 });
    schema.setState({ name: 'Test' });

    expect(schema.count).toBe(3);
    expect(schema.name).toBe('Test');
    expect(updateSpy).toHaveBeenCalledTimes(4);
  });
});

describe('Component with LocalState', () => {
  class CounterSchema extends StateSchema {
    count: number = 0;
  }

  class CounterState extends LocalState<CounterSchema> {
    constructor(component: BaseComponent) {
      super(CounterSchema, component);
    }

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
  }

  it('should automatically set up store when StateClass is provided', () => {
    class Counter extends Component<{}, CounterState> {
      constructor() {
        super({}, CounterState);
      }

      render() {
        return createElement('div', null, 'Counter');
      }
    }

    const counter = new Counter();
    expect(counter.store).toBeDefined();
    expect(counter.store instanceof CounterState).toBe(true);
    expect(counter.store.getState().count).toBe(0);
  });

  it('should sync component state with store state', () => {
    class Counter extends Component<{}, CounterState> {
      constructor() {
        super({}, CounterState);
      }

      render() {
        return createElement('div', null, 'Counter');
      }
    }

    const counter = new Counter();
    const initialState = counter.state;
    expect(initialState.count).toBe(0);

    counter.store.increment();
    // State should be synced
    expect(counter.state.count).toBe(1);
  });

  it('should allow accessing state via store.getState()', () => {
    class Counter extends Component<{}, CounterState> {
      constructor() {
        super({}, CounterState);
      }

      render() {
        const state = this.store.getState();
        return createElement('div', null, `Count: ${state.count}`);
      }
    }

    const counter = new Counter();
    const state = counter.store.getState();
    expect(state.count).toBe(0);

    counter.store.increment();
    expect(counter.store.getState().count).toBe(1);
  });

  it('should trigger component update when store state changes', () => {
    class Counter extends Component<{}, CounterState> {
      constructor() {
        super({}, CounterState);
      }

      render() {
        return createElement('div', null, 'Counter');
      }
    }

    const counter = new Counter();
    const updateSpy = vi.spyOn(counter, 'update');

    counter.store.increment();
    expect(updateSpy).toHaveBeenCalled();
  });
});
