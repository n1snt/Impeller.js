import { Component } from "./component";
import { mount } from "./render.js";
export { Component } from "./component";
export { createElement, VNode } from "./createElement";
export { Store } from "./store";
export { Router, RouterConfig, RouteParams, QueryParams } from "./router";
export { Link, LinkProps } from "./Link";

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
