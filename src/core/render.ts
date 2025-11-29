import { VNode } from "./createElement.js";

/**
 * Patch (update) the DOM based on differences between old and new VNodes
 * @param element - The DOM element to update
 * @param oldVNode - The previous VNode
 * @param newVNode - The new VNode
 */
export function patch(element: Node, oldVNode: VNode, newVNode: VNode): void {
  // Both are primitive values (text nodes)
  if (
    (typeof oldVNode === "string" || typeof oldVNode === "number") &&
    (typeof newVNode === "string" || typeof newVNode === "number")
  ) {
    if (oldVNode !== newVNode) {
      if (element.nodeType === Node.TEXT_NODE) {
        element.textContent = String(newVNode);
      }
    }
    return;
  }

  // Type changed: need to replace
  if (
    typeof oldVNode === "string" ||
    typeof oldVNode === "number" ||
    typeof newVNode === "string" ||
    typeof newVNode === "number"
  ) {
    // Type mismatch - replace the node
    const parent = element.parentNode;
    if (!parent) return;

    const nextSibling = element.nextSibling;
    const tempContainer = document.createElement("div");
    mount(newVNode, tempContainer);
    const newElement = tempContainer.firstChild;

    if (newElement) {
      parent.replaceChild(newElement, element);
    }
    return;
  }

  // Both are objects (elements or components)
  const oldObj = oldVNode as { type: any; props: any; children: VNode[] };
  const newObj = newVNode as { type: any; props: any; children: VNode[] };

  // Type changed: replace
  if (oldObj.type !== newObj.type) {
    const parent = element.parentNode;
    if (!parent) return;

    const nextSibling = element.nextSibling;
    const tempContainer = document.createElement("div");
    mount(newVNode, tempContainer);
    const newElement = tempContainer.firstChild;

    if (newElement) {
      parent.replaceChild(newElement, element);
    }
    return;
  }

  // Same type - update in place
  // Handle component types
  if (typeof oldObj.type === "function") {
    // Get the component instance from the DOM element
    // We store it during mount (see mount function)
    const componentInstance = (element as any).__componentInstance;

    if (componentInstance) {
      // Component instance exists - update its props
      // Merge children into props (React pattern)
      const propsWithChildren = {
        ...newObj.props,
        children: newObj.children,
      };
      componentInstance.updateProps(propsWithChildren);
    }
    // If no instance exists, the component will be remounted by parent
    return;
  }

  // Handle HTML elements
  if (typeof oldObj.type === "string" && element instanceof HTMLElement) {
    // Update props/attributes
    const oldProps = oldObj.props || {};
    const newProps = newObj.props || {};

    // Remove old props that are no longer present
    for (const key in oldProps) {
      if (!(key in newProps)) {
        // Handle HTML attributes
        if (key.startsWith('data-') || key.startsWith('aria-')) {
          element.removeAttribute(key);
        } else if (key === 'className') {
          element.className = '';
        } else {
          // For properties, try to set to empty/undefined
          try {
            // @ts-ignore
            element[key] = '';
          } catch {
            // Some properties can't be deleted, ignore
          }
        }
      }
    }

    // Update/add new props
    let propsChanged = false;
    for (const [key, value] of Object.entries(newProps)) {
      // Handle HTML attributes (data-*, aria-*) using setAttribute
      if (key.startsWith('data-') || key.startsWith('aria-')) {
        const currentValue = element.getAttribute(key);
        const newValue = value == null || value === false ? null : (value === true ? '' : String(value));
        if (currentValue !== newValue) {
          propsChanged = true;
          if (newValue === null) {
            element.removeAttribute(key);
          } else {
            element.setAttribute(key, newValue);
          }
        }
      } else if (key === 'className') {
        const newClassName = String(value || '');
        if (element.className !== newClassName) {
          propsChanged = true;
          element.className = newClassName;
        }
      } else {
        // Set as property for standard HTML properties and event handlers
        // @ts-ignore
        if (element[key] !== value) {
          propsChanged = true;
          // @ts-ignore
          element[key] = value;
        }
      }
    }

    // Patch children (filter out falsy values)
    const oldChildren = (oldObj.children || []).filter(
      (child) => child != null && child !== false && child !== true
    );
    const newChildren = (newObj.children || []).filter(
      (child) => child != null && child !== false && child !== true
    );
    const childNodes = Array.from(element.childNodes);

    // Process children: update existing, add new, remove old
    // We need to process removals from the end to avoid index shifting issues
    const minLength = Math.min(oldChildren.length, newChildren.length);

    // Update existing children
    for (let i = 0; i < minLength; i++) {
      if (childNodes[i]) {
        patch(childNodes[i], oldChildren[i], newChildren[i]);
      }
    }

    // Add new children
    for (let i = minLength; i < newChildren.length; i++) {
      const tempContainer = document.createElement("div");
      mount(newChildren[i], tempContainer);
      const newChild = tempContainer.firstChild;
      if (newChild) {
        element.appendChild(newChild);
      }
    }

    // Remove old children (from end to avoid index shifting)
    for (let i = childNodes.length - 1; i >= minLength; i--) {
      if (childNodes[i]) {
        element.removeChild(childNodes[i]);
      }
    }

    return;
  }
}

/**
 * Mount a virtual node (VNode) into a container
 * @param vnode - virtual DOM node
 * @param container - HTML element to mount into
 */
export function mount(vnode: VNode, container: HTMLElement): void {
  // Guard against undefined/null/false children
  if (vnode == null || vnode === false || vnode === true) {
    return;
  }

  // Handle primitive text nodes
  if (typeof vnode === "string" || typeof vnode === "number") {
    container.appendChild(document.createTextNode(String(vnode)));
    return;
  }

  // Handle class components
  if (typeof vnode.type === "function") {
    // Merge children into props for components (React pattern)
    const propsWithChildren = {
      ...vnode.props,
      children: vnode.children,
    };
    const instance = new vnode.type(propsWithChildren);
    const componentVNode = instance.render();

    // Create temporary container to get the root element
    const tempContainer = document.createElement("div");
    mount(componentVNode, tempContainer);

    // Get the root element and mark component as mounted
    const rootElement = tempContainer.firstChild as HTMLElement;
    if (rootElement) {
      instance._markMounted(rootElement, componentVNode);
      // Store component instance on the DOM element for prop updates
      (rootElement as any).__componentInstance = instance;
      container.appendChild(rootElement);
    }
    return;
  }

  // Handle HTML elements
  if (typeof vnode.type === "string") {
    const el = document.createElement(vnode.type);

    // Assign props / events
    for (const [key, value] of Object.entries(vnode.props || {})) {
      // Handle HTML attributes (data-*, aria-*) using setAttribute
      if (key.startsWith('data-') || key.startsWith('aria-')) {
        if (value != null && value !== false) {
          el.setAttribute(key, value === true ? '' : String(value));
        }
      } else if (key === 'className') {
        // className is a special case - set as property
        el.className = String(value || '');
      } else {
        // Set as property for standard HTML properties and event handlers
        // @ts-ignore
        el[key] = value;
      }
    }

    // Recursively mount children (filter out falsy values)
    vnode.children
      .filter((child) => child != null && child !== false && child !== true)
      .forEach((child) => mount(child, el));
    container.appendChild(el);
    return;
  }

  throw new Error("Invalid VNode type");
}
