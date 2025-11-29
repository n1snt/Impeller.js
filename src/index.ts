import { Component } from "./core/component.js";
import { mount } from "./core/render.js";
export { Component } from "./core/component.js";
export { createElement, VNode } from "./core/createElement.js";
export { Link, LinkProps } from "./router/Link.jsx";
export { QueryParams, RouteParams, Router, RouterConfig } from "./router/router.js";
export { State, Store } from "./store/store.js";

/**
 * Renders a component into a container.
 * @param component - Instance of a Small component
 * @param container - HTML element to mount into
 */
export function render(component: Component, container: HTMLElement) {
  // Clear container
  container.innerHTML = "";
  // Mount the component's render output directly
  const vnode = component.render();
  mount(vnode, container);

  // Mark the root element as the component's element
  if (container.firstChild instanceof HTMLElement) {
    component._markMounted(container.firstChild, vnode);
  }
}
