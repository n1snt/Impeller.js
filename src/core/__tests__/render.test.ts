import { describe, it, expect, beforeEach } from 'vitest';
import { mount, patch } from '../render';
import { createElement, VNode, Component } from '../../index';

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

describe('SVG rendering', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should mount SVG element with correct namespace', () => {
    const vnode = createElement('svg', { viewBox: '0 0 24 24' });
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg).toBeInstanceOf(SVGElement);
    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg.tagName).toBe('svg');
  });

  it('should set SVG attributes correctly', () => {
    const vnode = createElement('svg', {
      viewBox: '0 0 24 24',
      width: '24',
      height: '24'
    });
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg.getAttribute('width')).toBe('24');
    expect(svg.getAttribute('height')).toBe('24');
  });

  it('should handle SVG path element with path data', () => {
    const vnode = createElement('path', {
      d: 'M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z',
      fill: 'currentColor'
    });
    mount(vnode, container);
    const path = container.firstChild as SVGElement;
    expect(path).toBeInstanceOf(SVGElement);
    expect(path.tagName.toLowerCase()).toBe('path');
    expect(path.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(path.getAttribute('d')).toBe('M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z');
    expect(path.getAttribute('fill')).toBe('currentColor');
  });

  it('should handle SVG stroke attributes', () => {
    const vnode = createElement('path', {
      stroke: 'black',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    });
    mount(vnode, container);
    const path = container.firstChild as SVGElement;
    expect(path.getAttribute('stroke')).toBe('black');
    expect(path.getAttribute('strokeWidth')).toBe('2');
    expect(path.getAttribute('strokeLinecap')).toBe('round');
    expect(path.getAttribute('strokeLinejoin')).toBe('round');
  });

  it('should handle className on SVG elements as class attribute', () => {
    const vnode = createElement('svg', { className: 'w-5 h-5' });
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg.getAttribute('class')).toBe('w-5 h-5');
    // SVGElement has className as SVGAnimatedString, but we use class attribute
    expect(svg.getAttribute('class')).toBe('w-5 h-5');
  });

  it('should mount nested SVG elements', () => {
    const vnode = createElement('svg', { viewBox: '0 0 24 24' },
      createElement('path', { d: 'M12 2L2 7' }),
      createElement('circle', { cx: '12', cy: '12', r: '10' })
    );
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg.children.length).toBe(2);
    expect(svg.children[0]).toBeInstanceOf(SVGElement);
    expect(svg.children[0].tagName.toLowerCase()).toBe('path');
    expect(svg.children[0].namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg.children[1]).toBeInstanceOf(SVGElement);
    expect(svg.children[1].tagName.toLowerCase()).toBe('circle');
    expect(svg.children[1].namespaceURI).toBe('http://www.w3.org/2000/svg');
  });

  it('should mount SVG element within HTML element', () => {
    const vnode = createElement('div', null,
      createElement('svg', { viewBox: '0 0 24 24' },
        createElement('path', { d: 'M12 2' })
      )
    );
    mount(vnode, container);
    const div = container.firstChild as HTMLElement;
    const svg = div.firstChild as SVGElement;
    expect(svg).toBeInstanceOf(SVGElement);
    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
    const path = svg.firstChild as SVGElement;
    expect(path).toBeInstanceOf(SVGElement);
    expect(path.tagName.toLowerCase()).toBe('path');
    expect(path.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(path.getAttribute('d')).toBe('M12 2');
  });

  it('should mount component that renders SVG', () => {
    class IconComponent extends Component {
      render() {
        return createElement('svg', { viewBox: '0 0 24 24', className: 'icon' },
          createElement('path', { d: 'M12 2', fill: 'currentColor' })
        );
      }
    }
    const vnode = createElement(IconComponent);
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg).toBeInstanceOf(SVGElement);
    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg.getAttribute('class')).toBe('icon');
    const path = svg.firstChild as SVGElement;
    expect(path.tagName.toLowerCase()).toBe('path');
    expect(path.getAttribute('fill')).toBe('currentColor');
  });

  it('should patch SVG element attributes', () => {
    const oldVNode = createElement('svg', { viewBox: '0 0 24 24', width: '24' });
    const newVNode = createElement('svg', { viewBox: '0 0 48 48', width: '48', height: '48' });
    mount(oldVNode, container);
    const svg = container.firstChild as SVGElement;
    patch(svg, oldVNode, newVNode);
    expect(svg.getAttribute('viewBox')).toBe('0 0 48 48');
    expect(svg.getAttribute('width')).toBe('48');
    expect(svg.getAttribute('height')).toBe('48');
  });

  it('should patch SVG className', () => {
    const oldVNode = createElement('svg', { className: 'old-class' });
    const newVNode = createElement('svg', { className: 'new-class' });
    mount(oldVNode, container);
    const svg = container.firstChild as SVGElement;
    patch(svg, oldVNode, newVNode);
    expect(svg.getAttribute('class')).toBe('new-class');
  });

  it('should patch SVG children', () => {
    const oldVNode = createElement('svg', { viewBox: '0 0 24 24' },
      createElement('path', { d: 'M12 2' })
    );
    const newVNode = createElement('svg', { viewBox: '0 0 24 24' },
      createElement('path', { d: 'M12 2' }),
      createElement('circle', { cx: '12', cy: '12', r: '10' })
    );
    mount(oldVNode, container);
    const svg = container.firstChild as SVGElement;
    patch(svg, oldVNode, newVNode);
    expect(svg.children.length).toBe(2);
    expect(svg.children[0]).toBeInstanceOf(SVGElement);
    expect(svg.children[0].tagName.toLowerCase()).toBe('path');
    expect(svg.children[1]).toBeInstanceOf(SVGElement);
    expect(svg.children[1].tagName.toLowerCase()).toBe('circle');
  });

  it('should replace HTML element with SVG element', () => {
    const oldVNode = createElement('div', { id: 'old' });
    const newVNode = createElement('svg', { viewBox: '0 0 24 24' });
    mount(oldVNode, container);
    const oldElement = container.firstChild as HTMLElement;
    patch(oldElement, oldVNode, newVNode);
    const svg = container.firstChild as SVGElement;
    expect(svg).toBeInstanceOf(SVGElement);
    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
  });

  it('should replace SVG element with HTML element', () => {
    const oldVNode = createElement('svg', { viewBox: '0 0 24 24' });
    const newVNode = createElement('div', { id: 'new' });
    mount(oldVNode, container);
    const oldElement = container.firstChild as SVGElement;
    patch(oldElement, oldVNode, newVNode);
    const div = container.firstChild as HTMLElement;
    expect(div).toBeInstanceOf(HTMLDivElement);
    expect(div.id).toBe('new');
  });

  it('should handle multiple SVG elements with different attributes', () => {
    const vnode = createElement('div', null,
      createElement('svg', { viewBox: '0 0 24 24', className: 'icon-1' },
        createElement('path', { d: 'M12 2', fill: 'red' })
      ),
      createElement('svg', { viewBox: '0 0 48 48', className: 'icon-2' },
        createElement('circle', { cx: '24', cy: '24', r: '20', fill: 'blue' })
      )
    );
    mount(vnode, container);
    const div = container.firstChild as HTMLElement;
    expect(div.children.length).toBe(2);
    
    const svg1 = div.children[0] as SVGElement;
    expect(svg1.getAttribute('class')).toBe('icon-1');
    expect(svg1.getAttribute('viewBox')).toBe('0 0 24 24');
    
    const svg2 = div.children[1] as SVGElement;
    expect(svg2.getAttribute('class')).toBe('icon-2');
    expect(svg2.getAttribute('viewBox')).toBe('0 0 48 48');
  });

  it('should handle SVG elements with data and aria attributes', () => {
    const vnode = createElement('svg', {
      'data-testid': 'test-svg',
      'aria-label': 'Test icon',
      viewBox: '0 0 24 24'
    });
    mount(vnode, container);
    const svg = container.firstChild as SVGElement;
    expect(svg.getAttribute('data-testid')).toBe('test-svg');
    expect(svg.getAttribute('aria-label')).toBe('Test icon');
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
  });
});
