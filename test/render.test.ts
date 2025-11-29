import { describe, it, expect, beforeEach } from 'vitest';
import { mount, patch } from '../src/render';
import { createElement, VNode } from '../src/createElement';
import { Component } from '../src/component';

describe('mount', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should mount a text node', () => {
    mount('Hello World', container);
    expect(container.textContent).toBe('Hello World');
    expect(container.childNodes.length).toBe(1);
    expect(container.firstChild?.nodeType).toBe(Node.TEXT_NODE);
  });

  it('should mount a number as text', () => {
    mount(42, container);
    expect(container.textContent).toBe('42');
  });

  it('should mount a simple HTML element', () => {
    const vnode = createElement('div', { id: 'test' });
    mount(vnode, container);
    const element = container.firstChild as HTMLElement;
    expect(element.tagName).toBe('DIV');
    expect(element.id).toBe('test');
  });

  it('should mount element with props', () => {
    const vnode = createElement('div', { className: 'test-class', id: 'myDiv' });
    mount(vnode, container);
    const element = container.firstChild as HTMLElement;
    expect(element.className).toBe('test-class');
    expect(element.id).toBe('myDiv');
  });

  it('should mount element with text children', () => {
    const vnode = createElement('div', null, 'Hello', ' ', 'World');
    mount(vnode, container);
    expect(container.textContent).toBe('Hello World');
  });

  it('should mount nested elements', () => {
    const vnode = createElement('div', null,
      createElement('span', null, 'Hello'),
      createElement('span', null, 'World')
    );
    mount(vnode, container);
    const div = container.firstChild as HTMLElement;
    expect(div.children.length).toBe(2);
    expect(div.children[0].textContent).toBe('Hello');
    expect(div.children[1].textContent).toBe('World');
  });

  it('should mount a component', () => {
    class TestComponent extends Component {
      render() {
        return createElement('div', { id: 'component' }, 'Component Content');
      }
    }
    const vnode = createElement(TestComponent);
    mount(vnode, container);
    const element = container.firstChild as HTMLElement;
    expect(element.id).toBe('component');
    expect(element.textContent).toBe('Component Content');
  });

  it('should ignore null, undefined, false, and true children', () => {
    const vnode = createElement('div', null, 'Hello', null, 'World', false, undefined);
    mount(vnode, container);
    expect(container.textContent).toBe('HelloWorld');
  });

  it('should handle event handlers in props', () => {
    let clicked = false;
    const handleClick = () => { clicked = true; };
    const vnode = createElement('button', { onclick: handleClick }, 'Click me');
    mount(vnode, container);
    const button = container.firstChild as HTMLElement;
    (button as any).onclick();
    expect(clicked).toBe(true);
  });
});

describe('patch', () => {
  let container: HTMLElement;
  let element: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should update text content when text changes', () => {
    mount('Hello', container);
    const textNode = container.firstChild!;
    patch(textNode, 'Hello', 'World');
    expect(container.textContent).toBe('World');
  });

  it('should not update text if it has not changed', () => {
    mount('Hello', container);
    const textNode = container.firstChild!;
    const originalText = textNode.textContent;
    patch(textNode, 'Hello', 'Hello');
    expect(textNode.textContent).toBe(originalText);
  });

  it('should replace element when type changes', () => {
    const oldVNode = createElement('div', { id: 'old' }, 'Old');
    const newVNode = createElement('span', { id: 'new' }, 'New');
    mount(oldVNode, container);
    const oldElement = container.firstChild as HTMLElement;
    patch(oldElement, oldVNode, newVNode);
    expect(container.firstChild?.nodeName).toBe('SPAN');
    expect((container.firstChild as HTMLElement).id).toBe('new');
    expect(container.textContent).toBe('New');
  });

  it('should update props when they change', () => {
    const oldVNode = createElement('div', { id: 'old', className: 'old-class' });
    const newVNode = createElement('div', { id: 'new', className: 'new-class' });
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.id).toBe('new');
    expect(element.className).toBe('new-class');
  });

  it('should remove props that are no longer present', () => {
    const oldVNode = createElement('div', { id: 'test', className: 'old' });
    const newVNode = createElement('div', { id: 'test' });
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.className).toBe('');
  });

  it('should update children when they change', () => {
    const oldVNode = createElement('div', null, 'Old');
    const newVNode = createElement('div', null, 'New');
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.textContent).toBe('New');
  });

  it('should add new children', () => {
    const oldVNode = createElement('div', null, 'Child1');
    const newVNode = createElement('div', null, 'Child1', 'Child2', 'Child3');
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.childNodes.length).toBe(3);
    expect(element.textContent).toBe('Child1Child2Child3');
  });

  it('should remove old children', () => {
    const oldVNode = createElement('div', null, 'Child1', 'Child2', 'Child3');
    const newVNode = createElement('div', null, 'Child1');
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.childNodes.length).toBe(1);
    expect(element.textContent).toBe('Child1');
  });

  it('should update nested children', () => {
    const oldVNode = createElement('div', null,
      createElement('span', null, 'Old')
    );
    const newVNode = createElement('div', null,
      createElement('span', null, 'New')
    );
    mount(oldVNode, container);
    const element = container.firstChild as HTMLElement;
    patch(element, oldVNode, newVNode);
    expect(element.children[0].textContent).toBe('New');
  });

  it('should replace text node with element', () => {
    mount('Text', container);
    const textNode = container.firstChild!;
    const newVNode = createElement('div', null, 'Element');
    patch(textNode, 'Text', newVNode);
    expect(container.firstChild?.nodeName).toBe('DIV');
    expect(container.textContent).toBe('Element');
  });

  it('should replace element with text node', () => {
    const oldVNode = createElement('div', null, 'Element');
    mount(oldVNode, container);
    const element = container.firstChild!;
    patch(element, oldVNode, 'Text');
    expect(container.firstChild?.nodeType).toBe(Node.TEXT_NODE);
    expect(container.textContent).toBe('Text');
  });
});
