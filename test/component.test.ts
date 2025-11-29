import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Component } from '../src/component';
import { createElement } from '../src/createElement';
import { render } from '../src/index';

describe('Component', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should initialize with props and empty state', () => {
    class TestComponent extends Component<{ name: string }> {
      render() {
        return createElement('div', null, this.props.name);
      }
    }
    const component = new TestComponent({ name: 'Test' });
    expect(component.props.name).toBe('Test');
    expect(component.state).toEqual({});
  });

  it('should update state and trigger re-render', () => {
    class Counter extends Component<{}, { count: number }> {
      constructor() {
        super();
        this.state = { count: 0 };
      }

      render() {
        return createElement('div', null, `Count: ${this.state.count}`);
      }
    }

    const counter = new Counter();
    render(counter, container);
    expect(container.textContent).toBe('Count: 0');

    counter.setState({ count: 1 });
    expect(container.textContent).toBe('Count: 1');
    expect(counter.state.count).toBe(1);
  });

  it('should merge partial state updates', () => {
    interface State {
      count: number;
      name: string;
    }
    class TestComponent extends Component<{}, State> {
      constructor() {
        super();
        this.state = { count: 0, name: 'Initial' };
      }

      render() {
        return createElement('div', null, `${this.state.name}: ${this.state.count}`);
      }
    }

    const component = new TestComponent();
    render(component, container);
    expect(component.state).toEqual({ count: 0, name: 'Initial' });

    component.setState({ count: 5 });
    expect(component.state).toEqual({ count: 5, name: 'Initial' });
  });

  it('should call onMount lifecycle hook', () => {
    const onMountSpy = vi.fn();
    class TestComponent extends Component {
      onMount() {
        onMountSpy();
      }

      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    render(component, container);
    expect(onMountSpy).toHaveBeenCalledOnce();
  });

  it('should not call onMount multiple times', () => {
    const onMountSpy = vi.fn();
    class TestComponent extends Component {
      onMount() {
        onMountSpy();
      }

      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    render(component, container);
    component.setState({});
    expect(onMountSpy).toHaveBeenCalledOnce();
  });

  it('should update DOM when state changes', () => {
    class Counter extends Component<{}, { count: number }> {
      constructor() {
        super();
        this.state = { count: 0 };
      }

      increment = () => {
        this.setState({ count: this.state.count + 1 });
      };

      render() {
        return createElement('div', null,
          createElement('span', null, `Count: ${this.state.count}`),
          createElement('button', { onclick: this.increment }, 'Increment')
        );
      }
    }

    const counter = new Counter();
    render(counter, container);
    expect(container.querySelector('span')?.textContent).toBe('Count: 0');

    const button = container.querySelector('button') as HTMLElement;
    (button as any).onclick();
    expect(container.querySelector('span')?.textContent).toBe('Count: 1');
  });

  it('should handle component with children prop', () => {
    class Wrapper extends Component<{ children: any }> {
      render() {
        return createElement('div', { className: 'wrapper' }, ...this.props.children);
      }
    }

    const wrapper = new Wrapper({ children: [
      createElement('span', null, 'Child1'),
      createElement('span', null, 'Child2')
    ]});
    render(wrapper, container);
    expect(container.querySelectorAll('span').length).toBe(2);
  });

  it('should not update if element is not mounted', () => {
    class TestComponent extends Component<{}, { count: number }> {
      constructor() {
        super();
        this.state = { count: 0 };
      }

      render() {
        return createElement('div', null, `Count: ${this.state.count}`);
      }
    }

    const component = new TestComponent();
    // Don't render, just call setState
    component.setState({ count: 1 });
    // Should not throw, but also shouldn't update DOM
    expect(component.state.count).toBe(1);
  });

  it('should track previous VNode for efficient updates', () => {
    class TestComponent extends Component<{}, { count: number }> {
      constructor() {
        super();
        this.state = { count: 0 };
      }

      render() {
        return createElement('div', null, `Count: ${this.state.count}`);
      }
    }

    const component = new TestComponent();
    render(component, container);
    const initialElement = container.firstChild;

    component.setState({ count: 1 });
    // Should patch in place, not replace
    expect(container.firstChild).toBe(initialElement);
    expect(container.textContent).toBe('Count: 1');
  });
});
