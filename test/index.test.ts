import { describe, it, expect, beforeEach } from 'vitest';
import { render, Component, createElement } from '../src/index';

describe('render function', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should render a component into container', () => {
    class TestComponent extends Component {
      render() {
        return createElement('div', { id: 'test' }, 'Hello World');
      }
    }

    const component = new TestComponent();
    render(component, container);

    expect(container.innerHTML).toContain('Hello World');
    expect(container.querySelector('#test')).toBeTruthy();
  });

  it('should clear container before rendering', () => {
    container.innerHTML = '<div>Old Content</div>';

    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'New Content');
      }
    }

    const component = new TestComponent();
    render(component, container);

    expect(container.textContent).toBe('New Content');
    expect(container.children.length).toBe(1);
  });

  it('should mark component as mounted', () => {
    class TestComponent extends Component {
      render() {
        return createElement('div', null, 'Test');
      }
    }

    const component = new TestComponent();
    render(component, container);

    expect(component.element).toBe(container.firstChild);
  });

  it('should handle component with complex children', () => {
    class TestComponent extends Component {
      render() {
        return createElement('div', null,
          createElement('h1', null, 'Title'),
          createElement('p', null, 'Paragraph'),
          createElement('button', null, 'Click')
        );
      }
    }

    const component = new TestComponent();
    render(component, container);

    expect(container.querySelector('h1')?.textContent).toBe('Title');
    expect(container.querySelector('p')?.textContent).toBe('Paragraph');
    expect(container.querySelector('button')?.textContent).toBe('Click');
  });

  it('should handle nested components', () => {
    class ChildComponent extends Component {
      render() {
        return createElement('span', null, 'Child');
      }
    }

    class ParentComponent extends Component {
      render() {
        return createElement('div', null,
          createElement('h1', null, 'Parent'),
          createElement(ChildComponent)
        );
      }
    }

    const component = new ParentComponent();
    render(component, container);

    expect(container.querySelector('h1')?.textContent).toBe('Parent');
    expect(container.querySelector('span')?.textContent).toBe('Child');
  });
});
