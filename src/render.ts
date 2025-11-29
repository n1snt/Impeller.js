import { VNode } from "./createElement";

/**
 * Mount a virtual node (VNode) into a container
 * @param vnode - virtual DOM node
 * @param container - HTML element to mount into
 */
export function mount(vnode: VNode, container: HTMLElement): void {
  // Handle primitive text nodes
  if (typeof vnode === "string" || typeof vnode === "number") {
    container.appendChild(document.createTextNode(String(vnode)));
    return;
  }

  // Handle class components
  if (typeof vnode.type === "function") {
    const instance = new vnode.type(vnode.props);
    mount(instance.render(), container);
    return;
  }

  // Handle HTML elements
  if (typeof vnode.type === "string") {
    const el = document.createElement(vnode.type);

    // Assign props / events
    for (const [key, value] of Object.entries(vnode.props || {})) {
      // @ts-ignore
      el[key] = value;
    }

    // Recursively mount children
    vnode.children.forEach((child) => mount(child, el));
    container.appendChild(el);
    return;
  }

  throw new Error("Invalid VNode type");
}
