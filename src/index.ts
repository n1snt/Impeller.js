import { Component } from "./component";
import { mount } from "./render.js";
export { Component } from "./component";
export { createElement, VNode } from "./createElement";

// Keep track of the root component and container
let rootComponent: Component | null = null;
let rootContainer: HTMLElement | null = null;

/**
 * Renders a component into a container.
 * @param component - Instance of a Small component
 * @param container - HTML element to mount into
 */
export function render(component: Component, container: HTMLElement) {
  rootComponent = component;
  rootContainer = container;
  mount(component.render(), container);
}

/**
 * Re-renders the root component (called after setState)
 */
export function rerender() {
  if (!rootComponent || !rootContainer) return;

  // Naive full re-render for now
  rootContainer.innerHTML = "";
  mount(rootComponent.render(), rootContainer);
}
