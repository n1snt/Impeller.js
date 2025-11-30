import { describe, it, expect, beforeEach } from 'vitest';
import { StatelessComponent, createElement, render } from '../../../index';

describe('StatelessComponent', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should initialize with props and no state', () => {
    class TestComponent extends StatelessComponent<{ name: string }> {
      render() {
        return createElement('div', null, this.props.name);
      }
    }
    const component = new TestComponent({ name: 'Test' });
    expect(component.props.name).toBe('Test');
    // StatelessComponent should not have state property
    expect('state' in component).toBe(false);
  });

  it('should rerender when props change', () => {
    class Greeting extends StatelessComponent<{ name: string }> {
      render() {
        return createElement('div', null, `Hello, ${this.props.name}!`);
      }
    }

    const greeting = new Greeting({ name: 'Alice' });
    render(greeting, container);
    expect(container.textContent).toBe('Hello, Alice!');

    // Update props - should trigger rerender
    greeting.updateProps({ name: 'Bob' });
    expect(container.textContent).toBe('Hello, Bob!');
  });

  it('should not rerender when props are the same (deep equality)', () => {
    let renderCount = 0;
    class TestComponent extends StatelessComponent<{ data: { count: number } }> {
      render() {
        renderCount++;
        return createElement('div', null, `Count: ${this.props.data.count}`);
      }
    }

    const component = new TestComponent({ data: { count: 5 } });
    render(component, container);
    expect(renderCount).toBe(1);
    expect(container.textContent).toBe('Count: 5');

    // Update with same props (deep equality) - should not rerender
    component.updateProps({ data: { count: 5 } });
    expect(renderCount).toBe(1); // Should not increment

    // Update with different props - should rerender
    component.updateProps({ data: { count: 10 } });
    expect(renderCount).toBe(2);
    expect(container.textContent).toBe('Count: 10');
  });

  it('should handle nested object props with deep equality', () => {
    let renderCount = 0;
    interface Props {
      user: {
        name: string;
        address: {
          city: string;
          zip: number;
        };
      };
    }

    class UserCard extends StatelessComponent<Props> {
      render() {
        renderCount++;
        return createElement('div', null,
          createElement('h3', null, this.props.user.name),
          createElement('p', null, `${this.props.user.address.city}, ${this.props.user.address.zip}`)
        );
      }
    }

    const props1: Props = {
      user: {
        name: 'John',
        address: {
          city: 'NYC',
          zip: 10001,
        },
      },
    };

    const component = new UserCard(props1);
    render(component, container);
    expect(renderCount).toBe(1);

    // Same props (deep equality) - should not rerender
    const props2: Props = {
      user: {
        name: 'John',
        address: {
          city: 'NYC',
          zip: 10001,
        },
      },
    };
    component.updateProps(props2);
    expect(renderCount).toBe(1);

    // Different props - should rerender
    component.updateProps({
      user: {
        name: 'Jane',
        address: {
          city: 'LA',
          zip: 90001,
        },
      },
    });
    expect(renderCount).toBe(2);
    expect(container.querySelector('h3')?.textContent).toBe('Jane');
  });

  it('should handle array props with deep equality', () => {
    let renderCount = 0;
    class ListComponent extends StatelessComponent<{ items: string[] }> {
      render() {
        renderCount++;
        return createElement('ul', null,
          ...this.props.items.map(item => createElement('li', null, item))
        );
      }
    }

    const component = new ListComponent({ items: ['a', 'b', 'c'] });
    render(component, container);
    expect(renderCount).toBe(1);
    expect(container.querySelectorAll('li').length).toBe(3);

    // Same array (deep equality) - should not rerender
    component.updateProps({ items: ['a', 'b', 'c'] });
    expect(renderCount).toBe(1);

    // Different array - should rerender
    component.updateProps({ items: ['x', 'y'] });
    expect(renderCount).toBe(2);
    expect(container.querySelectorAll('li').length).toBe(2);
  });

  it('should work with parent component prop updates', () => {
    class Child extends StatelessComponent<{ value: number }> {
      render() {
        return createElement('span', null, `Value: ${this.props.value}`);
      }
    }

    class Parent extends StatelessComponent<{ count: number }> {
      render() {
        return createElement('div', null,
          createElement('h2', null, `Count: ${this.props.count}`),
          createElement(Child, { value: this.props.count })
        );
      }
    }

    const parent = new Parent({ count: 5 });
    render(parent, container);
    expect(container.textContent).toContain('Count: 5');
    expect(container.textContent).toContain('Value: 5');

    // Update parent props - should update child props too
    parent.updateProps({ count: 10 });
    expect(container.textContent).toContain('Count: 10');
    expect(container.textContent).toContain('Value: 10');
  });
});

