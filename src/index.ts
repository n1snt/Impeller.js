import { BaseComponent } from "./core/component/index.js";
import { mount } from "./core/render.js";
export { BaseComponent, Component, StatelessComponent } from "./core/component/index.js";
export { createElement, VNode } from "./core/createElement.js";
export { Link, LinkProps } from "./router/Link.jsx";
export { QueryParams, RouteParams, Router, RouterConfig } from "./router/router.js";
export { LocalState, StateSchema } from "./store/localState.js";
export { State, Store } from "./store/store.js";

/**
 * Renders a component into a container.
 * @param component - Instance of a Small component
 * @param container - HTML element to mount into
 */
export function render(component: BaseComponent, container: HTMLElement) {
  // Clear container
  container.innerHTML = "";
  // Mount the component's render output directly
  const vnode = component.render();
  mount(vnode, container);

  // Mark the root element as the component's element
  if (container.firstChild instanceof HTMLElement) {
    component._markMounted(container.firstChild, vnode);
    // Store component instance on the root element for prop updates
    (container.firstChild as any).__componentInstance = component;
  }
}
