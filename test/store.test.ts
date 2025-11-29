import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Store } from '../src/store';
import { Component } from '../src/component';
import { createElement } from '../src/createElement';

describe('Store', () => {
  it('should initialize with initial state', () => {
    const store = new Store({ count: 0, name: 'Test' });
    expect(store.getState()).toEqual({ count: 0, name: 'Test' });
  });

  it('should update state', () => {
    const store = new Store({ count: 0 });
    store.setState({ count: 5 });
    expect(store.getState()).toEqual({ count: 5 });
  });

  it('should merge partial state updates', () => {
    const store = new Store({ count: 0, name: 'Initial' });
    store.setState({ count: 10 });
    expect(store.getState()).toEqual({ count: 10, name: 'Initial' });
  });

  it('should notify subscribed components when state changes', () => {
    const store = new Store({ count: 0 });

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

    store.setState({ count: 1 });
    expect(updateSpy1).toHaveBeenCalledOnce();
    expect(updateSpy2).toHaveBeenCalledOnce();
  });

  it('should not notify unsubscribed components', () => {
    const store = new Store({ count: 0 });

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

    store.setState({ count: 1 });
    expect(updateSpy1).not.toHaveBeenCalled();
    expect(updateSpy2).toHaveBeenCalledOnce();
  });

  it('should handle multiple subscriptions of the same component', () => {
    const store = new Store({ count: 0 });

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    const updateSpy = vi.spyOn(component, 'update');

    store.subscribe(component);
    store.subscribe(component); // Subscribe twice

    store.setState({ count: 1 });
    // Should only be called once (Set prevents duplicates)
    expect(updateSpy).toHaveBeenCalledOnce();
  });

  it('should handle unsubscribing a component that was never subscribed', () => {
    const store = new Store({ count: 0 });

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
    const store = new Store({ items: ['a', 'b'] });
    const state1 = store.getState();
    store.setState({ items: ['a', 'b', 'c'] });
    const state2 = store.getState();

    // State should be new object (shallow copy)
    expect(state1).not.toBe(state2);
    expect(state2.items).toEqual(['a', 'b', 'c']);
  });

  it('should work with complex state objects', () => {
    interface ComplexState {
      user: { name: string; age: number };
      settings: { theme: string };
    }
    const store = new Store<ComplexState>({
      user: { name: 'John', age: 30 },
      settings: { theme: 'dark' }
    });

    store.setState({ user: { name: 'Jane', age: 25 } });
    const state = store.getState();
    expect(state.user.name).toBe('Jane');
    expect(state.user.age).toBe(25);
    expect(state.settings.theme).toBe('dark');
  });
});
