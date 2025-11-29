import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Store, State, Component, createElement } from '../../index';

describe('Store', () => {
  // Test State classes
  class TestState extends State {
    count: number = 0;
    name: string = '';
  }

  class ComplexTestState extends State {
    items: string[] = [];
  }

  class UserState extends State {
    user: { name: string; age: number } = { name: '', age: 0 };
    settings: { theme: string } = { theme: '' };
  }

  it('should initialize with initial state', () => {
    class TestStateWithName extends State {
      count: number = 0;
      name: string = 'Test';
    }

    class TestStore extends Store<TestStateWithName> {
      constructor() {
        super(TestStateWithName);
      }
    }

    const store = new TestStore();
    expect(store.getState().count).toBe(0);
    expect(store.getState().name).toBe('Test');
  });

  it('should update state', () => {
    class TestStore extends Store<TestState> {
      constructor() {
        super(TestState);
      }
    }

    const store = new TestStore();
    store.getState().setState({ count: 5 });
    expect(store.getState().count).toBe(5);
  });

  it('should merge partial state updates', () => {
    class TestStateWithName extends State {
      count: number = 0;
      name: string = 'Initial';
    }

    class TestStore extends Store<TestStateWithName> {
      constructor() {
        super(TestStateWithName);
      }
    }

    const store = new TestStore();
    store.getState().setState({ count: 10 });
    expect(store.getState().count).toBe(10);
    expect(store.getState().name).toBe('Initial');
  });

  it('should notify subscribed components when state changes', () => {
    class TestStore extends Store<TestState> {
      constructor() {
        super(TestState);
      }
    }

    const store = new TestStore();

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component1 = new TestComponent();
    const component2 = new TestComponent();

    const updateSpy1 = vi.spyOn(component1, 'update');
    const updateSpy2 = vi.spyOn(component2, 'update');

    store.subscribe(component1);
    store.subscribe(component2);

    store.getState().setState({ count: 1 });
    expect(updateSpy1).toHaveBeenCalledOnce();
    expect(updateSpy2).toHaveBeenCalledOnce();
  });

  it('should not notify unsubscribed components', () => {
    class TestStore extends Store<TestState> {
      constructor() {
        super(TestState);
      }
    }

    const store = new TestStore();

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component1 = new TestComponent();
    const component2 = new TestComponent();

    const updateSpy1 = vi.spyOn(component1, 'update');
    const updateSpy2 = vi.spyOn(component2, 'update');

    store.subscribe(component1);
    store.subscribe(component2);
    store.unsubscribe(component1);

    store.getState().setState({ count: 1 });
    expect(updateSpy1).not.toHaveBeenCalled();
    expect(updateSpy2).toHaveBeenCalledOnce();
  });

  it('should handle multiple subscriptions of the same component', () => {
    class TestStore extends Store<TestState> {
      constructor() {
        super(TestState);
      }
    }

    const store = new TestStore();

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    const updateSpy = vi.spyOn(component, 'update');

    store.subscribe(component);
    store.subscribe(component); // Subscribe twice

    store.getState().setState({ count: 1 });
    // Should only be called once (Set prevents duplicates)
    expect(updateSpy).toHaveBeenCalledOnce();
  });

  it('should handle unsubscribing a component that was never subscribed', () => {
    class TestStore extends Store<TestState> {
      constructor() {
        super(TestState);
      }
    }

    const store = new TestStore();

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    // Should not throw
    expect(() => store.unsubscribe(component)).not.toThrow();
  });

  it('should maintain state immutability pattern', () => {
    class TestStore extends Store<ComplexTestState> {
      constructor() {
        super(ComplexTestState);
      }
    }

    const store = new TestStore();
    store.getState().items = ['a', 'b'];
    const state1 = store.getState();
    store.getState().setState({ items: ['a', 'b', 'c'] });
    const state2 = store.getState();

    // State instance should be the same (it's mutated), but items array is new
    expect(state1).toBe(state2); // Same instance
    expect(state2.items).toEqual(['a', 'b', 'c']);
  });

  it('should work with complex state objects', () => {
    class TestStore extends Store<UserState> {
      constructor() {
        super(UserState);
      }
    }

    const store = new TestStore();
    store.getState().user = { name: 'John', age: 30 };
    store.getState().settings = { theme: 'dark' };

    store.getState().setState({ user: { name: 'Jane', age: 25 } });
    const state = store.getState();
    expect(state.user.name).toBe('Jane');
    expect(state.user.age).toBe(25);
    expect(state.settings.theme).toBe('dark');
  });
});
