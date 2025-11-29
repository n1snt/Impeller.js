import { describe, it, expect } from 'vitest';
import { createElement, VNode } from '../src/createElement';
import { Component } from '../src/component';

describe('createElement', () => {
  it('should create a VNode for a simple HTML element', () => {
    const vnode = createElement('div');
    expect(vnode).toEqual({
      type: 'div',
      props: {},
      children: [],
    });
  });

  it('should create a VNode with props', () => {
    const vnode = createElement('div', { className: 'test', id: 'myDiv' });
    expect(vnode).toEqual({
      type: 'div',
      props: { className: 'test', id: 'myDiv' },
      children: [],
    });
  });

  it('should create a VNode with text children', () => {
    const vnode = createElement('div', null, 'Hello', 'World');
    expect(vnode).toEqual({
      type: 'div',
      props: {},
      children: ['Hello', 'World'],
    });
  });

  it('should create a VNode with nested elements', () => {
    const child = createElement('span', null, 'Child');
    const vnode = createElement('div', null, child);
    expect(vnode).toEqual({
      type: 'div',
      props: {},
      children: [child],
    });
  });

  it('should filter out null and undefined children', () => {
    const vnode = createElement('div', null, 'Hello', null, 'World', undefined);
    expect(vnode.children).toEqual(['Hello', 'World']);
  });

  it('should filter out false and true children', () => {
    const vnode = createElement('div', null, 'Hello', false, 'World', true);
    expect(vnode.children).toEqual(['Hello', 'World']);
  });

  it('should create a VNode with component type', () => {
    class TestComponent extends Component {
      render() {
        return createElement('div');
      }
    }
    const vnode = createElement(TestComponent, { prop1: 'value1' });
    expect(vnode.type).toBe(TestComponent);
    expect(vnode.props).toEqual({ prop1: 'value1' });
    expect(vnode.children).toEqual([]);
  });

  it('should handle numeric children', () => {
    const vnode = createElement('div', null, 42, 'text');
    expect(vnode.children).toEqual([42, 'text']);
  });

  it('should handle empty props as empty object', () => {
    const vnode = createElement('div');
    expect(vnode.props).toEqual({});
  });

  it('should handle mixed children types', () => {
    const child1 = createElement('span', null, 'Child1');
    const vnode = createElement('div', null, 'Text', child1, 123, null);
    expect(vnode.children.length).toBe(3);
    expect(vnode.children[0]).toBe('Text');
    expect(vnode.children[1]).toBe(child1);
    expect(vnode.children[2]).toBe(123);
  });
});
